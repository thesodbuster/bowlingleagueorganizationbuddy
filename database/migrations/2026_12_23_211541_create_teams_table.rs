use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("teams", |table| {
            table.id();
            table.string("name");
            table.foreign_id("league_id").references("leagues");
            table.small_integer("points_won");
            table.small_integer("points_lost");
            table.small_integer("points_forfeited");
            table.timestamps();
        })
        .await
}
