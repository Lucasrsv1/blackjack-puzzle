import { Component, input, InputSignal } from "@angular/core";

import { IonBadge } from "@ionic/angular/standalone";

import { Hand } from "src/app/models/hand";

import { CardComponent } from "../card/card.component";

@Component({
	selector: "app-hand",
	templateUrl: "./hand.component.html",
	styleUrls: ["./hand.component.scss"],
	imports: [CardComponent, IonBadge]
})
export class HandComponent {
	public hand: InputSignal<Hand> = input.required();

	constructor () { }
}
