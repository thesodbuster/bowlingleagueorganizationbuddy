use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::Bowler;

#[laravel::input(fills = Bowler)]
#[validate(authenticated)]
pub struct StoreBowler {
    #[validate(required, max_length(255))]
    pub first_name: String,
    #[validate(required, max_length(255))]
    pub last_name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(Bowler::email))]
    pub email: String,
}

#[laravel::input(fills = Bowler)]
#[validate(authenticated)]
pub struct UpdateBowler {
    #[validate(required, max_length(255))]
    pub first_name: String,
    #[validate(required, max_length(255))]
    pub last_name: String,
    #[transform(lowercase)]
    #[validate(
        required,
        email,
        max_length(255),
        unique(Bowler::email, ignore = route("bowler"))
    )]
    pub email: String,
}

pub async fn index() -> laravel::Result<Page> {
    let bowlers = Bowler::query()
        .order_by(Bowler::last_name)
        .order_by(Bowler::first_name)
        .order_by(Bowler::id.desc())
        .get()
        .await?;

    Ok(inertia::render("Bowlers/Index", props! { bowlers }))
}

pub async fn create() -> Page {
    inertia::render("Bowlers/Create", props! {})
}

pub async fn store(Valid(input): Valid<StoreBowler>) -> laravel::Result<Redirect> {
    let bowler = create!(Bowler { ..input }).await?;

    Ok(redirect!(show, &bowler))
}

pub async fn show(bowler: Bowler) -> Page {
    inertia::render("Bowlers/Show", props! { bowler })
}

pub async fn edit(bowler: Bowler) -> Page {
    inertia::render("Bowlers/Edit", props! { bowler })
}

pub async fn update(
    mut bowler: Bowler,
    Valid(input): Valid<UpdateBowler>,
) -> laravel::Result<Redirect> {
    update!(bowler { ..input }).await?;

    Ok(redirect!(show, &bowler))
}

pub async fn destroy(bowler: Bowler) -> laravel::Result<Redirect> {
    bowler.delete().await?;

    Ok(redirect!(index))
}

pub async fn factory() -> laravel::Result<Redirect> {
    Bowler::factory().count(100).create().await?;

    Ok(redirect!(index))
}