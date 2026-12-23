use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("leagues", |table| {
            table.id();
            table.string("name");
            table.string("day");
            table.time("start_time");
            table.year("year");
            table.timestamps();
        })
        .await
}
