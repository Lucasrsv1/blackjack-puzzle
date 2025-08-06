import { Component, EnvironmentInjector, inject } from "@angular/core";

import { addIcons } from "ionicons";
import { ellipse, square, triangle } from "ionicons/icons";
import { IonIcon, IonLabel, IonTabBar, IonTabButton, IonTabs } from "@ionic/angular/standalone";

@Component({
	selector: "app-tabs",
	templateUrl: "game.page.html",
	styleUrls: ["game.page.scss"],
	imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel]
})
export class GamePage {
	public environmentInjector = inject(EnvironmentInjector);

	constructor () {
		addIcons({ triangle, ellipse, square });
	}
}
