import { Component, OnDestroy } from "@angular/core";
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";

import { addIcons } from "ionicons";
import { checkmarkCircleOutline, closeCircleOutline, ellipsisHorizontal, ellipsisVertical, removeCircleOutline } from "ionicons/icons";
import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonItem, IonList, IonPopover, IonText, IonToolbar } from "@ionic/angular/standalone";

import { debounceTime, Subscription } from "rxjs";

import { Card } from "src/app/models/card";
import { IAlternativeStats } from "src/app/models/solver";
import { IRoundSettings, Round, RoundResult } from "src/app/models/round";

import { RoundComponent } from "src/app/components/round/round.component";

import { DecksService } from "src/app/services/decks/decks.service";
import { PuzzleService } from "src/app/services/puzzle/puzzle.service";
import { SolverService } from "src/app/services/solver/solver.service";

@Component({
	selector: "app-overview",
	templateUrl: "overview.page.html",
	styleUrls: ["overview.page.scss"],
	imports: [
		IonItem,
		IonList,
		IonPopover,
		IonText,
		IonIcon,
		IonButton,
		IonButtons,
		IonToolbar,
		IonHeader,
		IonContent,
		RoundComponent,
		FormsModule,
		ReactiveFormsModule
	]
})
export class OverviewPage implements OnDestroy {
	public rounds: Round[] = [];
	public score: number = 0;
	public draws: number = 0;
	public losses: number = 0;
	public victories: number = 0;
	public solution: IAlternativeStats;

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
		private readonly puzzleService: PuzzleService,
		private readonly solverService: SolverService
	) {
		addIcons({ checkmarkCircleOutline, closeCircleOutline, ellipsisHorizontal, ellipsisVertical, removeCircleOutline });

		this.form = this.formBuilder.group({});
		this.cards = this.decksService.getShuffledCards(2);
		this.solution = this.solverService.solve(this.cards);
		console.log(this.solution);

		this.updatePuzzle();
		this.subscription = this.form.valueChanges
			.pipe(debounceTime(100))
			.subscribe(_ => this.updatePuzzle());
	}

	public ngOnDestroy (): void {
		this.subscription.unsubscribe();
	}

	public setHitSoft (hitSoft: boolean): void {
		for (const controlName in this.form.controls) {
			const patchedValue: IRoundSettings = this.form.controls[controlName].value;
			patchedValue.hitSoft = hitSoft;

			this.form.controls[controlName].patchValue(patchedValue);
		}

		this.defaultRound.hitSoft = hitSoft;
	}

	public updatePuzzle (): void {
		this.rounds = this.puzzleService.computePuzzle(this.cards, this.form.value, this.defaultRound);

		this.score = 0;
		this.draws = 0;
		this.losses = 0;
		this.victories = 0;

		for (let i = 0; i < this.rounds.length; i++) {
			const controlName = `round-${i}`;
			if (!this.form.get(controlName))
				this.form.addControl(controlName, new FormControl(this.defaultRound));

			if (this.rounds[i].result() === RoundResult.Victory) {
				this.score++;
				this.victories++;
			} else if (this.rounds[i].result() === RoundResult.Loss) {
				this.score--;
				this.losses++;
			} else {
				this.draws++;
			}
		}
	}
}
