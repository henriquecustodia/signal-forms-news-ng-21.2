import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { form, FormRoot as FormRootDirective, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-form-root',
  imports: [FormRootDirective, FormField],
  templateUrl: './form-root.html',
  styleUrl: './form-root.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormRoot {
  modelo = signal({ nome: '' });
  
  meuFormulario = form(this.modelo, () => {}, {
    submission: {
      action: async (f) => {
        alert('Formulário válido enviado: ' + JSON.stringify(f().value()));
        return undefined;
      }
    }
  });
}
