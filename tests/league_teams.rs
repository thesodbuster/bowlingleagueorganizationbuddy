use app::models::{League, Team, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn authenticated_users_can_add_and_update_a_league_team(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let league = create!(League {
        name: "Tuesday League",
        day: "Tue",
        start_time: laravel::time::civil::Time::constant(19, 0, 0, 0),
        year: 2026,
    })
    .await?;

    app.post(format!("/leagues/{}/teams", league.id))
        .acting_as(&user)
        .form([("name", "Team One")])
        .await
        .assert_redirect_to(format!("/leagues/{}", league.id));

    let mut teams = Team::query().filter(Team::league_id.eq(league.id)).get().await?;
    assert_eq!(teams.len(), 1);
    let team = teams.pop().unwrap();

    app.put(format!("/leagues/{}/teams/{}", league.id, team.id))
        .acting_as(&user)
        .form([("name", "Updated Team")])
        .await
        .assert_redirect_to(format!("/leagues/{}", league.id));

    app.assert_database_has(
        "teams",
        json!({
            "id": team.id,
            "league_id": league.id,
            "name": "Updated Team",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_league_cannot_have_more_than_eight_teams(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let league = create!(League {
        name: "Tuesday League",
        day: "Tue",
        start_time: laravel::time::civil::Time::constant(19, 0, 0, 0),
        year: 2026,
    })
    .await?;

    for name in [
        "Team One",
        "Team Two",
        "Team Three",
        "Team Four",
        "Team Five",
        "Team Six",
        "Team Seven",
        "Team Eight",
    ] {
        app.post(format!("/leagues/{}/teams", league.id))
            .acting_as(&user)
            .form([("name", name)])
            .await
            .assert_redirect_to(format!("/leagues/{}", league.id));
    }

    app.post(format!("/leagues/{}/teams", league.id))
        .acting_as(&user)
        .from(format!("/leagues/{}", league.id))
        .form([("name", "Team Nine")])
        .await
        .assert_redirect_back_with_errors(&["name"]);

    let team_count = Team::query().filter(Team::league_id.eq(league.id)).count().await?;
    assert_eq!(team_count, 8);

    Ok(())
}
