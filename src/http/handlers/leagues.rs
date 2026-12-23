use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

// Models
use crate::models::{Bowler, League, Team};

/**
 * CRUD functions for leagues
 */

// Create
#[laravel::input(fills = League)]
#[validate(authenticated)]
pub struct StoreLeague {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, max_length(255))]
    pub day: String,
    #[validate(required)]
    pub start_time: laravel::time::civil::Time,
    #[validate(required)]
    pub year: i32,
}

// Update
#[laravel::input(fills = League)]
#[validate(authenticated)]
pub struct UpdateLeague {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, max_length(255))]
    pub day: String,
    #[validate(required)]
    pub start_time: laravel::time::civil::Time,
    #[validate(required)]
    pub year: i32,
}

// Read (All leagues)
pub async fn index() -> laravel::Result<Page> {
    let leagues = League::query().order_by("name").get().await?;

    // Render leagues component with props
    Ok(inertia::render("Leagues/LeagueManager", props! { leagues }))
}

pub async fn show(league: League) -> laravel::Result<Page> {
    let bowlers = league
        .bowlers()
        .query()
        .order_by(Bowler::last_name)
        .order_by(Bowler::first_name)
        .order_by(Bowler::id.desc())
        .get()
        .await?;
    let available_bowlers = Bowler::query()
        .order_by(Bowler::last_name)
        .order_by(Bowler::first_name)
        .order_by(Bowler::id.desc())
        .get()
        .await?;
    let teams = Team::query()
        .filter(Team::league_id.eq(league.id))
        .with(Team::bowlers)
        .order_by(Team::name)
        .get()
        .await?;

    Ok(inertia::render(
        "Leagues/League",
        props! { league, bowlers, available_bowlers, teams },
    ))
}

// Create a new league
pub async fn store(Valid(input): Valid<StoreLeague>) -> laravel::Result<Redirect> {
    create!(League { ..input }).await?;

    Ok(redirect!(index))
}
