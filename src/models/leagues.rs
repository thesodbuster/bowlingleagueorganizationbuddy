use laravel::model::{BelongsToMany, HasMany, join_row, model};
use laravel::time::Timestamp;

use crate::models::{Bowler, Team};

#[join_row(table = "bowler_leagues")]
pub struct BowlerLeague {
    pub year: i16,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model]
pub struct League {
    pub id: i32,
    pub name: String,
    pub day: String,
    pub start_time: laravel::time::civil::Time,
    pub year: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
    #[belongs_to_many]
    pub bowlers: BelongsToMany<Bowler, BowlerLeague>,
    #[has_many]
    pub teams: HasMany<Team>,
}
