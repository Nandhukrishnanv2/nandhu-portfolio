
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

  form = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;
  emailPrepared = false;
  private readonly emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  isValidEmail(email: string): boolean {
    return this.emailPattern.test(email.trim());
  }

  sendEmail(): void {

    this.submitted = true;
    this.emailPrepared = false;

    // Check for empty fields
    if (
      !this.form.name.trim() ||
      !this.form.email.trim() ||
      !this.form.subject.trim() ||
      !this.form.message.trim()
    ) {
      return;
    }

    // Validate email format
    if (!this.isValidEmail(this.form.email)) {
      return;
    }

    // Recipient email
    const recipient = 'nandhukrishnanv3@gmail.com';

    // Email subject
    const subject = encodeURIComponent(this.form.subject.trim());

    // Email body
    const body = encodeURIComponent(
      `Hi Nandhu,

${this.form.message.trim()}

-------------------------
Contact Details
-------------------------

Name: ${this.form.name.trim()}
Email: ${this.form.email.trim()}

Sent from your portfolio website.`
    );

    // Create mailto URL
    const mailtoLink =
      `mailto:${recipient}?subject=${subject}&body=${body}`;

    // Open default email application
    window.location.href = mailtoLink;

    this.emailPrepared = true;
  }

}
