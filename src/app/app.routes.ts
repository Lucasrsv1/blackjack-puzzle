import { Routes } from "@angular/router";

export const routes: Routes = [
	{ path: "menu", loadComponent: () => import("./pages/menu/menu.page").then(m => m.MenuPage) },
	{ path: "game", loadChildren: () => import("./pages/game/game.routes").then(m => m.routes) },

	// No match
	{ path: "", redirectTo: "menu", pathMatch: "full" },
	{ path: "**", redirectTo: "menu" }
];
