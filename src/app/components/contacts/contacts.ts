import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

@Component({
  selector: 'app-contacts',
  imports: [FormsModule],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {
  protected readonly form = signal<ContactForm>({
    name: '',
    email: '',
    message: '',
  });
  protected readonly sent = signal(false);

  protected readonly socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/abel-ordo%C3%B1ez-8a67242ab/',
      icon: 'fab fa-linkedin-in',
      description: 'Conecta conmigo profesionalmente.',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/daniel2000x0/daniel2000x0',
      icon: 'fab fa-github',
      description: 'Revisa mis proyectos y repositorios.',
    },
    {
      name: 'Twitter / X',
      url: 'https://x.com/nekoark430769',
      icon: 'fab fa-twitter',
      description: 'Redes sociales y publicaciones.',
    },
  ];

  submitForm() {
    const { name, email, message } = this.form();
    if (!name || !email || !message) return;
    const subject = encodeURIComponent('Contacto desde portafolio');
    const body = encodeURIComponent(
      `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`
    );
    window.location.href = `mailto:abel.ordonez@email.com?subject=${subject}&body=${body}`;
    this.sent.set(true);
    this.form.set({ name: '', email: '', message: '' });
    setTimeout(() => this.sent.set(false), 5000);
  }
}
