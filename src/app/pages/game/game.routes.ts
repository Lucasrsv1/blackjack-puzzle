import { Routes } from "@angular/router";

import { GamePage } from "./game.page";

export const routes: Routes = [
	{
		path: "",
		component: GamePage,
		children: [
			{ path: "overview", loadComponent: () => import("./overview/overview.page").then(m => m.OverviewPage) },
			{ path: "single-hand", loadComponent: () => import("./single-hand/single-hand.page").then(m => m.SingleHandPage) },
			{ path: "blackjack", loadComponent: () => import("./blackjack/blackjack.page").then(m => m.BlackjackPage) },
			{ path: "", redirectTo: "/game/overview", pathMatch: "full" }
		]
	}
];
