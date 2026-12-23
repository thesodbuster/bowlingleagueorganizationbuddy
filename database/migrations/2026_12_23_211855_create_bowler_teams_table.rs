use laravel::db::AnyTransaction;

// Create one to many relationship to map a bowler to their teams
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("bowler_teams", |table| {
            table.id();
            table.foreign_id("team_id").references("teams");
            table.foreign_id("bowler_id").references("bowlers");
            table.timestamps();
        })
        .await
}
