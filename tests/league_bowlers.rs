use app::models::{Bowler, League, User};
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

    app.post(format!("/leagues/{}/bowlers", league.id))
        .acting_as(&user)
        .form([("bowler_id", bowler.id)])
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

    app.get(format!("/leagues/{}", league.id))
        .acting_as(&user)
        .await
        .assert_inertia()
        .component("Leagues/League")
        .has("league")
        .has("bowlers")
        .has("available_bowlers");

    Ok(())
}
