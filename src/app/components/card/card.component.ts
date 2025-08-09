import { Component, Input } from "@angular/core";

import { IonImg, IonText } from "@ionic/angular/standalone";

import { Card } from "src/app/models/card";

@Component({
	selector: "app-card",
	templateUrl: "./card.component.html",
	styleUrls: ["./card.component.scss"],
	imports: [IonImg, IonText]
})
export class CardComponent {
	@Input({ required: true })
	public card!: Card;

	constructor () { }
}
