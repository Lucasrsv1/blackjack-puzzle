import { Component, Input } from "@angular/core";
import { ControlValueAccessor, FormBuilder, FormControl, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule, Validators } from "@angular/forms";

import { addIcons } from "ionicons";
import { addOutline, removeOutline } from "ionicons/icons";
import { IonButton, IonCard, IonIcon, IonItem, IonList, IonRange, IonText, IonToggle } from "@ionic/angular/standalone";

import { IRoundSettings, Round } from "src/app/models/round";

import { HandComponent } from "../hand/hand.component";

@Component({
	selector: "app-round",
	templateUrl: "./round.component.html",
	styleUrls: ["./round.component.scss"],
	providers: [
		{ provide: NG_VALUE_ACCESSOR, multi: true, useExisting: RoundComponent }
	],
	imports: [
		IonButton,
		IonIcon,
		IonCard,
		IonItem,
		IonList,
		IonRange,
		IonText,
		IonToggle,
		HandComponent,
		FormsModule,
		ReactiveFormsModule
	]
})
export class RoundComponent implements ControlValueAccessor {
	@Input({ required: true })
	public round!: Round;

	public form: FormGroup;

	private onChange = (value: IRoundSettings) => {};
	private onTouched = () => {};

	constructor (private readonly formBuilder: FormBuilder) {
		addIcons({ addOutline, removeOutline });

		this.form = this.formBuilder.group({
			stand: new FormControl(17, [Validators.min(4), Validators.max(21)]),
			hitSoft: new FormControl(true)
		});
	}

	public subtract (): void {
		this.form.get("stand")?.patchValue(Math.max(4, this.form.get("stand")?.value - 1));
		this.formChanged();
	}

	public add (): void {
		this.form.get("stand")?.patchValue(Math.min(21, this.form.get("stand")?.value + 1));
		this.formChanged();
	}

	public formChanged (): void {
		this.onChange(this.form.value);
		this.onTouched();
	}

	/**
	 * Called by Angular when writing a value to the control
	 */
	public writeValue (value: IRoundSettings): void {
		this.form.get("stand")?.setValue(value.stand);
		this.form.get("hitSoft")?.setValue(value.hitSoft);
	}

	/**
	 * Save the callback to call when value changes
	 */
	public registerOnChange (fn: (value: IRoundSettings) => void): void {
		this.onChange = fn;
	}

	/**
	 * Save the callback to call when control is touched
	 */
	public registerOnTouched (fn: () => void): void {
		this.onTouched = fn;
	}
}
