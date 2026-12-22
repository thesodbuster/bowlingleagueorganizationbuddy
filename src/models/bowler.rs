use laravel::model::{Faker, IntoCreate, create, factory, model};

// Bowler model structure
#[model]
pub struct Bowler {
    pub id: i32,
    pub first_name: String,
    pub last_name: String,
    pub email: String,
    pub created_at: laravel::time::Timestamp,
    pub updated_at: laravel::time::Timestamp,
}

// Bowler factory for generating test data
#[factory(Bowler)]
pub struct BowlerFactory;
impl BowlerFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Bowler> {
        create!(Bowler {
            first_name: fake.first_name(),
            last_name: fake.last_name(),
            email: fake.unique().email(),
        })
    }
}
