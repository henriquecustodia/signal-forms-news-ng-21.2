import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { required } from '@angular/forms/signals';
import { SignalFormControl } from '@angular/forms/signals/compat';

@Component({
  selector: 'app-signal-form-control',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './signal-form-control.html',
  styleUrl: './signal-form-control.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignalFormControlPage {
  private formBuilder = inject(NonNullableFormBuilder);

  phoneNumber = new SignalFormControl('', (path) => {
    required(path, {
      message: 'O telefone é obrigatório!',
    });
  });

  passengerGroup = this.formBuilder.group({
    firstName: '',
    phoneNumber: this.phoneNumber,
  });
}
