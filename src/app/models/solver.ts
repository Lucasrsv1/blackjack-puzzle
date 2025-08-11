import { Card } from "./card";
import { IRoundSettings } from "./round";

export interface ISolverRoundSettings extends IRoundSettings {
	roundResult: number;
	qtyCardsLeft: number;
}

export interface IAlternativeStats {
	victories: number;
	losses: number;
	draws: number;
	balance: number;
	history: ISolverRoundSettings[];
}

export interface IAlternative {
	roundResult: number;
	cardsLeft: Card[];
	stats: IAlternativeStats;
}
