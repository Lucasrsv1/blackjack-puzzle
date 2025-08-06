import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Component, OnInit } from "@angular/core";

import { IonContent, IonHeader, IonTitle, IonToolbar } from "@ionic/angular/standalone";

@Component({
	selector: "app-single-hand",
	templateUrl: "./single-hand.page.html",
	styleUrls: ["./single-hand.page.scss"],
	standalone: true,
	imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class SingleHandPage implements OnInit {
	constructor () { }

	public ngOnInit (): void {}
}
