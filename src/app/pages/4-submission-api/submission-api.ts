import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { form, FormField, required, FormRoot } from '@angular/forms/signals';

@Component({
  selector: 'app-submission-api',
  imports: [FormField, FormRoot],
  templateUrl: './submission-api.html',
  styleUrl: './submission-api.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubmissionApi {
  modelo = signal({ nome: '' });

  meuFormulario = form(
    this.modelo,
    (schema) => {
      required(schema.nome);
    },
    {
      submission: {
        action: async (f) => {
          const valores = f().value();
          alert('Formulário válido enviado! Valores: ' + JSON.stringify(valores));
          return undefined;
        },
        onInvalid: (f) => {
          f().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
        ignoreValidators: 'none',
      },
    },
  );
}
