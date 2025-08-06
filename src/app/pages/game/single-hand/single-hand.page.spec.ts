import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SingleHandPage } from "./single-hand.page";

describe("SingleHandPage", () => {
	let component: SingleHandPage;
	let fixture: ComponentFixture<SingleHandPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(SingleHandPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
