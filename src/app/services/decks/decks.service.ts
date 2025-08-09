import { Injectable } from "@angular/core";

import { Card, Suits } from "src/app/models/card";

@Injectable({ providedIn: "root" })
export class DecksService {
	constructor () { }

	public getShuffledCards (qtyOfDecks: number) {
		let cards: Card[] = [];
		for (let i = 0; i < qtyOfDecks; i++)
			cards = cards.concat(this.buildDeck());

		for (let i = cards.length; i > 0; i--) {
			const j = Math.floor(Math.random() * i);
			[cards[i - 1], cards[j]] = [cards[j], cards[i - 1]];
		}

		return cards;
	}

	private buildDeck (): Card[] {
		const cards: Card[] = [];
		for (const suit of [Suits.Clubs, Suits.Diamonds, Suits.Hearts, Suits.Spades]) {
			for (let rank = 1; rank <= 13; rank++)
				cards.push(new Card(rank, suit));
		}

		return cards;
	}
}
