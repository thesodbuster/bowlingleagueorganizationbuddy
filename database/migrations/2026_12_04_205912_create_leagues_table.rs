use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("leagues", |table| {
            table.id();
            table.string("name");
            table.time("start_time");
            table.timestamps();
        })
        .await
}
