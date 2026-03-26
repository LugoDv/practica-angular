import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent {
  formData = {
    name: '',
    email: '',
    message: '',
  };

  onSubmit(): void {
    if (this.formData.name && this.formData.email && this.formData.message) {
      console.log('Formulario enviado:', this.formData);
      alert(
        `¡Gracias ${this.formData.name}! Tu mensaje ha sido enviado. Nos pondremos en contacto contigo pronto.`,
      );
      // Reset form
      this.formData = { name: '', email: '', message: '' };
    } else {
      alert('Por favor, completa todos los campos del formulario.');
    }
  }
}
