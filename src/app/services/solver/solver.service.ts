import { Injectable } from "@angular/core";

import { Card } from "src/app/models/card";
import { Hand } from "src/app/models/hand";
import { IAlternative, IAlternativeStats } from "src/app/models/solver";

@Injectable({ providedIn: "root" })
export class SolverService {
	constructor () { }

	public solve (cards: Card[]): IAlternativeStats {
		const roundsAlternatives: Record<number, IAlternative[]> = {};
		for (let i = 0; i <= cards.length - 60; i++)
			roundsAlternatives[cards.length - i] = this.computeRound(cards.slice(i));

		const roundsResults: Record<number, IAlternative> = {};
		for (let i = cards.length - 60; i >= 0; i--) {
			let bestFuture = null;

			for (const alternative of roundsAlternatives[cards.length - i]) {
				if (alternative.cardsLeft.length in roundsResults) {
					alternative.stats.victories += roundsResults[alternative.cardsLeft.length].stats.victories;
					alternative.stats.losses += roundsResults[alternative.cardsLeft.length].stats.losses;
					alternative.stats.draws += roundsResults[alternative.cardsLeft.length].stats.draws;
					alternative.stats.balance += roundsResults[alternative.cardsLeft.length].stats.balance;
					alternative.stats.history = alternative.stats.history.concat(roundsResults[alternative.cardsLeft.length].stats.history);
				}

				if (!bestFuture || bestFuture.stats.balance < alternative.stats.balance)
					bestFuture = alternative;
			}

			roundsResults[cards.length - i] = bestFuture!;
		}

		return roundsResults[cards.length].stats;
	}

	private computeRound (cards: Card[]): IAlternative[] {
		const alternatives = [];

		const player = new Hand([]);
		const dealer = new Hand([]);

		player.add(cards.shift()!);
		dealer.add(cards.shift()!);
		player.add(cards.shift()!);
		dealer.add(cards.shift()!);

		alternatives.push(this.computeAlternative(cards, player, dealer));

		while (player.handValue().total < 21) {
			player.add(cards.shift()!);
			alternatives.push(this.computeAlternative(cards, player, dealer));
		}

		const filteredAlternatives: Record<number, IAlternative> = {};
		for (const alternative of alternatives) {
			const qtyCardsLeft = alternative.cardsLeft.length;
			if (filteredAlternatives[qtyCardsLeft] && filteredAlternatives[qtyCardsLeft].roundResult >= alternative.roundResult)
				continue;

			filteredAlternatives[qtyCardsLeft] = alternative;
		}

		return Object.keys(filteredAlternatives).map(qtyCardsLeft => filteredAlternatives[Number(qtyCardsLeft)]);
	}

	private computeAlternative (cardsLeft: Card[], playerHand: Hand, dealerHand: Hand): IAlternative {
		const cards = cardsLeft.slice();
		const player = playerHand.clone();
		const dealer = dealerHand.clone();

		if (player.handValue().total < 21) {
			while (dealer.handValue().total < 17 || (dealer.handValue().total === 17 && dealer.handValue().soft))
				dealer.add(cards.shift()!);
		}

		let roundResult = 0;
		if (player.handValue().total <= 21 && (dealer.handValue().total < player.handValue().total || dealer.handValue().total > 21))
			roundResult = +1;
		else if (player.handValue().total > 21 || (dealer.handValue().total <= 21 && player.handValue().total < dealer.handValue().total) || (player.handValue().total === 21 && dealer.handValue().total === 21 && player.handValue().numberOfCards > 2 && dealer.handValue().numberOfCards === 2))
			roundResult = -1;

		const stats: IAlternativeStats = {
			victories: 0,
			losses: 0,
			draws: 0,
			balance: roundResult,
			history: [{
				roundResult,
				stand: Math.min(player.handValue().total, 21),
				hitSoft: !player.handValue().soft,
				qtyCardsLeft: cards.length
			}]
		};

		if (roundResult > 0)
			stats.victories++;
		else if (roundResult < 0)
			stats.losses++;
		else
			stats.draws++;

		return {
			roundResult,
			cardsLeft: cards,
			stats
		};
	}
}
