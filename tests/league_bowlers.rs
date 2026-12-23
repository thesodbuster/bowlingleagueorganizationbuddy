use app::models::{Bowler, League, Team, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn authenticated_users_can_map_a_bowler_to_a_league(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let league = create!(League {
        name: "Tuesday League",
        day: "Tue",
        start_time: laravel::time::civil::Time::constant(19, 0, 0, 0),
        year: 2026,
    })
    .await?;
    let bowler = Bowler::factory().create().await?;
    let team = create!(Team {
        name: "Tuesday Team",
        league_id: league.id,
    })
    .await?;

    app.post(format!("/leagues/{}/bowlers", league.id))
        .acting_as(&user)
        .form([("bowler_id", bowler.id), ("team_id", team.id)])
        .await
        .assert_redirect();

    app.assert_database_has(
        "bowler_leagues",
        json!({
            "league_id": league.id,
            "bowler_id": bowler.id,
            "year": 2026,
        }),
    )
    .await;
    app.assert_database_has(
        "bowler_teams",
        json!({
            "team_id": team.id,
            "bowler_id": bowler.id,
        }),
    )
    .await;

    app.get(format!("/leagues/{}", league.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("Leagues/League")
        .has("league")
        .has("bowlers")
        .has("available_bowlers")
        .equals("teams.0.name", "Tuesday Team")
        .equals("teams.0.bowlers.0.id", bowler.id);

    Ok(())
}

#[laravel::test]
async fn bowlers_must_be_assigned_to_a_team_in_the_league(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let league = create!(League {
        name: "Tuesday League",
        day: "Tue",
        start_time: laravel::time::civil::Time::constant(19, 0, 0, 0),
        year: 2026,
    })
    .await?;
    let other_league = create!(League {
        name: "Thursday League",
        day: "Thu",
        start_time: laravel::time::civil::Time::constant(19, 0, 0, 0),
        year: 2026,
    })
    .await?;
    let other_team = create!(Team {
        name: "Thursday Team",
        league_id: other_league.id,
    })
    .await?;
    let bowler = Bowler::factory().create().await?;

    app.post(format!("/leagues/{}/bowlers", league.id))
        .acting_as(&user)
        .from(format!("/leagues/{}", league.id))
        .form([("bowler_id", bowler.id)])
        .await
        .assert_redirect_back_with_errors(&["team_id"]);

    app.post(format!("/leagues/{}/bowlers", league.id))
        .acting_as(&user)
        .from(format!("/leagues/{}", league.id))
        .form([("bowler_id", bowler.id), ("team_id", other_team.id)])
        .await
        .assert_redirect_back_with_errors(&["team_id"]);

    app.assert_database_missing(
        "bowler_leagues",
        json!({
            "league_id": league.id,
            "bowler_id": bowler.id,
        }),
    )
    .await;

    Ok(())
}
