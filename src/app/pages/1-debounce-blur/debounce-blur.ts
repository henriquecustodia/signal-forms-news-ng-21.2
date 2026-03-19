import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { form, debounce, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-debounce-blur',
  imports: [FormField],
  templateUrl: './debounce-blur.html',
  styleUrl: './debounce-blur.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DebounceBlur {
  model = signal({ username: '' });

  userForm = form(this.model, (schema) => {
    debounce(schema.username, 1000);
  });
}
