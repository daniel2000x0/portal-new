import { Component, signal } from '@angular/core';
import { Footer } from './components/footer/footer';
import { Contacts } from './components/contacts/contacts';
import { Projects } from './components/projects/projects';
import { Hero } from './components/hero/hero';
import { Header } from './components/header/header';
import { Skill } from './components/skill/skill';
import { About } from './components/about/about';
import { ScrollRevealDirective } from './shared/scroll-reveal.directive';

@Component({
  selector: 'app-root',
  imports: [Footer, Header, Contacts, Projects, Hero, Skill, About, ScrollRevealDirective],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('portafolio-new');
}
