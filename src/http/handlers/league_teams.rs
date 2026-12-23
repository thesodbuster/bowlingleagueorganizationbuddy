use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::validation::invalid;

use crate::models::{League, Team};

#[laravel::input]
#[validate(authenticated)]
pub struct StoreLeagueTeam {
    #[validate(required, max_length(255))]
    pub name: String,
}

#[laravel::input]
#[validate(authenticated)]
pub struct UpdateLeagueTeam {
    #[validate(required, max_length(255))]
    pub name: String,
}

pub async fn store(league: League, Valid(input): Valid<StoreLeagueTeam>) -> laravel::Result<Redirect> {
    let team_count = league.teams().count().await?;
    if team_count >= 8 {
        invalid!(name => "A league can have no more than 8 teams.");
    }

    create!(Team {
        league_id: league.id,
        name: input.name,
    })
    .await?;

    Ok(Redirect::to(format!("/leagues/{}", league.id)))
}

pub async fn update(
    league: League,
    mut team: Team,
    Valid(input): Valid<UpdateLeagueTeam>,
) -> laravel::Result<Redirect> {
    laravel::abort_if(team.league_id != league.id, 404)?;

    update!(team { name: input.name }).await?;

    Ok(Redirect::to(format!("/leagues/{}", league.id)))
}
