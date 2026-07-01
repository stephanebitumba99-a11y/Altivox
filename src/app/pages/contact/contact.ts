import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  name = '';
  email = '';
  telephone = '';
  message = '';

  loading = false;
  success = false;
  error = false;

  async sendMessage() {
    if (!this.name || !this.email || !this.message) {
      alert("Veuillez remplir les champs obligatoires");
      return;
    }

    this.loading = true;
    this.success = false;
    this.error = false;

    try {
      const response = await fetch('/api/send-mail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: this.name,
          email: this.email,
          telephone: this.telephone,
          message: this.message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        this.success = true;

        // reset form
        this.name = '';
        this.email = '';
        this.telephone = '';
        this.message = '';
      } else {
        this.error = true;
        console.error(data);
      }

    } catch (err) {
      this.error = true;
      console.error(err);
    }

    this.loading = false;
  }
}