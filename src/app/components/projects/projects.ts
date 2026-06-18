import { Component } from '@angular/core';

interface Project {
  title: string;
  description: string;
  image: string;
  url: string;
  techs: { name: string; class: string }[];
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected readonly projects: Project[] = [
    {
      title: 'Módulo de Asistencias - irfeyal.org',
      description:
        'Sistema de control de asistencias con registro, reportes y dashboards para la gestión educativa.',
      image: 'img/proyectos/irfeyal.JPG',
      url: 'https://www.irfeyal.org',
      techs: [
        { name: 'Angular', class: 'tech-angular' },
        { name: 'PrimeNG', class: 'tech-primeng' },
        { name: 'Java', class: 'tech-java' },
      ],
    },
    {
      title: 'API REST con NestJS',
      description:
        'Backend modular con autenticación JWT, CRUD completo, documentación con Swagger y PostgreSQL.',
      image: 'img/proyectos/api-nest.jpg',
      url: '#',
      techs: [
        { name: 'NestJS', class: 'tech-nestjs' },
        { name: 'TypeScript', class: 'tech-typescript' },
        { name: 'PostgreSQL', class: 'tech-postgresql' },
      ],
    },
    {
      title: 'Sistema Ecommerce',
      description:
        'Tienda online con carrito de compras, pasarela de pago, panel de administración y gestión de inventario.',
      image: 'img/proyectos/ecommerce.jpg',
      url: '#',
      techs: [
        { name: 'Angular', class: 'tech-angular' },
        { name: 'NestJS', class: 'tech-nestjs' },
        { name: 'PostgreSQL', class: 'tech-postgresql' },
      ],
    },
  ];
}
