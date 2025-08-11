import { computed, signal, WritableSignal } from "@angular/core";

import { Card } from "./card";

export interface IHandValue {
	soft: boolean;
	total: number;
	numberOfCards: number;
}

export class Hand {
	public cards: WritableSignal<Card[]> = signal<Card[]>([]);

	public handValue = computed<IHandValue>(() => {
		const cards = this.cards();

		let soft = false;
		let total = cards.reduce((sum, card) => sum + card.value, 0);

		const containsAce = cards.some(card => card.rank === 1);
		if (containsAce && total <= 11) {
			total += 10;
			soft = true;
		}

		return { total, soft, numberOfCards: cards.length };
	});

	constructor (cards: Card[]) {
		this.cards.set(cards);
	}

	public add (card: Card): void {
		this.cards.update(value => value.concat([card]));
	}

	public clone (): Hand {
		return new Hand(this.cards().slice());
	}
}
