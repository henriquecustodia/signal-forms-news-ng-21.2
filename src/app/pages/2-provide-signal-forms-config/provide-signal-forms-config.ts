import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'app-provide-signal-forms-config',
  imports: [FormField],
  templateUrl: './provide-signal-forms-config.html',
  styleUrl: './provide-signal-forms-config.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProvideSignalFormsConfig {
  model = signal({ name: '' });

  configForm = form(this.model, (schema) => {
    required(schema.name, {
      message: 'O nome é obrigatório!',
    });
  });
}
