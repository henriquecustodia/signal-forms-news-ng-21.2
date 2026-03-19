import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { form, FormField, required, submit } from '@angular/forms/signals';

@Component({
  selector: 'app-focus-bound-control',
  imports: [FormField],
  templateUrl: './focus-bound-control.html',
  styleUrl: './focus-bound-control.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FocusBoundControl {
  loginModel = signal({ email: '', password: '' });
  loginForm = form(this.loginModel, (schema) => {
    required(schema.email, { message: 'Email é obrigatório' });
    required(schema.password, { message: 'Senha é obrigatória' });
  });

  submit() {
    submit(this.loginForm, {
      action: async (field, detail) => {
        console.log('value', field().value());
      },
      onInvalid: (field, detail) => {
        field().errorSummary()?.[0].fieldTree().focusBoundControl();
      },
    });
  }
}
