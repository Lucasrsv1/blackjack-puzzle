import { provideRouter } from "@angular/router";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { GamePage } from "./game.page";

describe("TabsPage", () => {
	let component: GamePage;
	let fixture: ComponentFixture<GamePage>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [GamePage],
			providers: [provideRouter([])]
		}).compileComponents();
	});

	beforeEach(() => {
		fixture = TestBed.createComponent(GamePage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
