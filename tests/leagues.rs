use app::models::User;
use laravel::testing::prelude::*;

#[laravel::test]
async fn authenticated_users_can_create_a_league_with_a_year(
    app: Application,
) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/leagues")
        .acting_as(&user)
        .form([
            ("name", "Tuesday League"),
            ("day", "Tue"),
            ("start_time", "19:30"),
            ("year", "2026"),
        ])
        .await
        .assert_redirect();

    app.assert_database_has(
        "leagues",
        json!({
            "name": "Tuesday League",
            "day": "Tue",
            "year": 2026,
        }),
    )
    .await;

    Ok(())
}
