use laravel::model::{BelongsTo, BelongsToMany, join_row, model};
use laravel::time::Timestamp;

use crate::models::{Bowler, League};

#[join_row(table = "bowler_teams")]
pub struct BowlerTeam {
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model]
pub struct Team {
    pub id: i32,
    pub league_id: i32,
    pub name: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub league: BelongsTo<League>,
    #[belongs_to_many]
    pub bowlers: BelongsToMany<Bowler, BowlerTeam>,
}
