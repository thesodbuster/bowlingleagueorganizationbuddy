use laravel::db;
use laravel::model::joined;
use laravel::prelude::*;
use crate::models::{Bowler, BowlerLeague, BowlerTeam, League, Team};

#[laravel::input]
#[validate(authenticated)]
pub struct StoreLeagueBowler {
    #[validate(required, exists(Bowler::id))]
    pub bowler_id: i32,
    #[validate(required, exists(Team::id))]
    pub team_id: i32,
}

pub async fn store(league: League, Valid(input): Valid<StoreLeagueBowler>) -> laravel::Result<Redirect> {
    let already_associated = league.bowlers().query().find(input.bowler_id).await?.is_some();
    laravel::abort_if(already_associated, 409)?;

    let mut matching_teams = league.teams().filter(Team::id.eq(input.team_id)).get().await?;
    let team = matching_teams.pop().ok_or_else(|| {
        laravel::abort_with(422, "Select a team from this league.")
    })?;

    let year = i16::try_from(league.year)
        .map_err(|_| laravel::abort_with(422, "The league year is outside the range supported by bowler_leagues"))?;

    db::transaction(async |_| {
        league
            .bowlers()
            .attach((input.bowler_id, joined!(BowlerLeague { year })))
            .await?;
        team.bowlers().attach((input.bowler_id, joined!(BowlerTeam {}))).await?;

        Ok(())
    })
    .await?;

    Ok(Redirect::to(format!("/leagues/{}", league.id)))
}
