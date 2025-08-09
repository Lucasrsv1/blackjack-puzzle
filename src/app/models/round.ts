import { computed, signal, Signal, WritableSignal } from "@angular/core";

import { Hand } from "./hand";

export enum RoundResult {
	Draw = "draw",
	Loss = "loss",
	Victory = "victory"
}

export interface IRoundSettings {
	stand: number;
	hitSoft: boolean;
}

export class Round {
	public dealerHand: WritableSignal<Hand> = signal<Hand>(new Hand([]));
	public playerHand: WritableSignal<Hand> = signal<Hand>(new Hand([]));

	public result: Signal<RoundResult> = computed(() => {
		const dealer = this.dealerHand().handValue();
		const player = this.playerHand().handValue();

		if (player.total <= 21 && (dealer.total < player.total || dealer.total > 21))
			return RoundResult.Victory;

		if (player.total > 21 || (dealer.total <= 21 && player.total < dealer.total) || (player.total === 21 && dealer.total === 21 && player.numberOfCards > 2 && dealer.numberOfCards === 2))
			return RoundResult.Loss;

		return RoundResult.Draw;
	});

	constructor (dealer: Hand, player: Hand) {
		this.dealerHand.set(dealer);
		this.playerHand.set(player);
	}
}
