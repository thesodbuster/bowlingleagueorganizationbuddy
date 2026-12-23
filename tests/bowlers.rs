use app::models::User;
use laravel::testing::prelude::*;

#[laravel::test]
async fn authenticated_users_can_create_a_bowler_from_the_index(
    app: Application,
) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/bowlers")
        .acting_as(&user)
        .form([
            ("first_name", "Jane"),
            ("last_name", "Smith"),
            ("email", "jane@example.com"),
        ])
        .await
        .assert_redirect_to("/bowlers");

    app.assert_database_has(
        "bowlers",
        json!({
            "first_name": "Jane",
            "last_name": "Smith",
            "email": "jane@example.com",
        }),
    )
    .await;

    Ok(())
}
