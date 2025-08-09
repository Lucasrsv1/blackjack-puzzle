import { Component, OnDestroy } from "@angular/core";
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";

import { IonContent } from "@ionic/angular/standalone";

import { Subscription } from "rxjs";

import { Card } from "src/app/models/card";
import { IRoundSettings, Round } from "src/app/models/round";

import { RoundComponent } from "src/app/components/round/round.component";

import { DecksService } from "src/app/services/decks/decks.service";
import { PuzzleService } from "src/app/services/puzzle/puzzle.service";

@Component({
	selector: "app-overview",
	templateUrl: "overview.page.html",
	styleUrls: ["overview.page.scss"],
	imports: [
		IonContent,
		RoundComponent,
		FormsModule,
		ReactiveFormsModule
	]
})
export class OverviewPage implements OnDestroy {
	public rounds: Round[] = [];

	public form: FormGroup;
	public defaultRound: IRoundSettings = {
		stand: 17,
		hitSoft: true
	};

	private cards: Card[];
	private subscription: Subscription;

	constructor (
		private readonly formBuilder: FormBuilder,
		private readonly decksService: DecksService,
		private readonly puzzleService: PuzzleService
	) {
		this.form = this.formBuilder.group({});
		this.cards = this.decksService.getShuffledCards(4);

		this.updatePuzzle();
		this.subscription = this.form.valueChanges.subscribe(_ => this.updatePuzzle());
	}

	public ngOnDestroy (): void {
		this.subscription.unsubscribe();
	}

	public updatePuzzle (): void {
		this.rounds = this.puzzleService.computePuzzle(this.cards, this.form.value, this.defaultRound);

		for (let i = 0; i < this.rounds.length; i++) {
			const controlName = `round-${i}`;
			if (!this.form.get(controlName))
				this.form.addControl(controlName, new FormControl(this.defaultRound));
		}
	}
}
