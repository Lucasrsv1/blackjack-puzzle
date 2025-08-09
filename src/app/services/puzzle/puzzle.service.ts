import { Injectable } from "@angular/core";

import { Card } from "src/app/models/card";
import { Hand } from "src/app/models/hand";
import { IRoundSettings, Round } from "src/app/models/round";

@Injectable({ providedIn: "root" })
export class PuzzleService {
	constructor () { }

	public computePuzzle (cards: Card[], formValues: Record<string, IRoundSettings>, defaultRound: IRoundSettings): Round[] {
		cards = cards.slice();
		const rounds: Round[] = [];

		let roundIndex = 0;
		while (cards.length > 60) {
			const dealerHand: Hand = new Hand([]);
			const playerHand: Hand = new Hand([]);
			const roundSettings = formValues[`round-${roundIndex}`] || defaultRound;

			playerHand.add(cards.pop()!);
			dealerHand.add(cards.pop()!);
			playerHand.add(cards.pop()!);
			dealerHand.add(cards.pop()!);

			// Apply player's actions
			while (
				playerHand.handValue().total < 21 && (
					playerHand.handValue().total < roundSettings.stand
					|| (playerHand.handValue().total === roundSettings.stand && playerHand.handValue().soft && roundSettings.hitSoft)
				)
			)
				playerHand.add(cards.pop()!);

			if (playerHand.handValue().total < 21) {
				// Apply dealer's actions
				while (
					dealerHand.handValue().total < 17
					|| (dealerHand.handValue().total === 17 && dealerHand.handValue().soft)
				)
					dealerHand.add(cards.pop()!);
			}

			roundIndex++;
			rounds.push(new Round(dealerHand, playerHand));
		}

		return rounds;
	}
}
