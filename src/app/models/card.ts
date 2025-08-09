export enum Suits {
	Spades = "spades",
	Hearts = "hearts",
	Diamonds = "diamonds",
	Clubs = "clubs"
}

export class Card {
	public readonly value: number;
	public readonly label: string;

	constructor (
		public readonly rank: number,
		public readonly suit: Suits
	) {
		this.value = Math.min(this.rank, 10);

		switch (this.rank) {
			case 1:
				this.label = "A";
				break;
			case 11:
				this.label = "J";
				break;
			case 12:
				this.label = "Q";
				break;
			case 13:
				this.label = "K";
				break;
			default:
				this.label = this.rank.toString();
				break;
		}
	}
}
