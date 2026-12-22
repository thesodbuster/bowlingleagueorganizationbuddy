use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("bowler_leagues", |table| {
            table.id();
            table.foreign_id("bowler_id").references("bowlers");
            table.foreign_id("league_id").references("leagues");
            table.small_integer("year");
            table.timestamps();
        })
        .await
}
