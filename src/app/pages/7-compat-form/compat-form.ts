import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, required } from '@angular/forms/signals';
import { compatForm } from '@angular/forms/signals/compat';

@Component({
  selector: 'app-compat-form',
  imports: [ReactiveFormsModule, FormField, JsonPipe],
  templateUrl: './compat-form.html',
  styleUrl: './compat-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompatFormPage {
  private formBuilder = inject(NonNullableFormBuilder);

  passengerGroup = this.formBuilder.group({
    firstName: ['', Validators.required],
  });

  checkinFormModel = signal({
    ticketId: '',
    passenger: this.passengerGroup,
  });

  checkinForm = compatForm(this.checkinFormModel, (path) => {
    required(path.ticketId, {
      message: 'O ticket ID é obrigatório!',
    });
  });
}
