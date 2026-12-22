use laravel::prelude::*;
use serde_json::json;

// Handler declarations
use crate::http::handlers::{bowlers, users, admin_dashboard};

pub fn routes(route: &mut Router) {
    route.get("/version", async || Json(json!({ "laravel": laravel::VERSION })));

    // Group of routes for bowler-related endpoints on the open API
    route.prefix("/bowlers").group(|route| {

        // Factory route
        route.post("/factory", bowlers::factory);
    });
}
