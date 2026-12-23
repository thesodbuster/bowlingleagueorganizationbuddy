use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::{admin_dashboard, auth, bowlers, league_bowlers, league_teams, leagues, users};

pub fn routes(route: &mut Router) {

    // Auth routes that redirect authenticated users away from login/register pages if token is present
    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
        route.get("/register", users::create);
        route.post("/register", users::store);
    });

    // Web routes that require authentication
    route.middleware(Authenticate).group(|route| {
        route.get("/bowlers", bowlers::index);
        route.post("/bowlers", bowlers::store);
        route.get("/bowlers/{id}", bowlers::show);
        route.put("/bowlers/{id}", bowlers::update);
        route.delete("/bowlers/{id}", bowlers::destroy);

        route.get("/leagues", leagues::index);
        route.post("/leagues", leagues::store);
        route.get("/leagues/{league}", leagues::show);
        route.post("/leagues/{league}/bowlers", league_bowlers::store);
        route.post("/leagues/{league}/teams", league_teams::store);
        route.put("/leagues/{league}/teams/{team}", league_teams::update);
        route.get("/admin-dashboard", admin_dashboard::show);
    });
    
    // Auto redirect authenticated users to the dashboard when they visit the root path
    route.redirect("/", "/admin-dashboard");


    route.get("/users/{id}", users::show);

    route.fallback(async || laravel::abort(404));
}