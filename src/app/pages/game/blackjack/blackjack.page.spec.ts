import { ComponentFixture, TestBed } from "@angular/core/testing";

import { BlackjackPage } from "./blackjack.page";

describe("BlackjackPage", () => {
	let component: BlackjackPage;
	let fixture: ComponentFixture<BlackjackPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(BlackjackPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
