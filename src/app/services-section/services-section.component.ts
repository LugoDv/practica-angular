import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';

interface Service {
  name: string;
  description: string;
  price: string;
  features: string[];
  image: string;
}

@Component({
  selector: 'app-services-section',
  imports: [MatCardModule, MatChipsModule, MatButtonModule],
  templateUrl: './services-section.component.html',
  styleUrl: './services-section.component.scss',
})
export class ServicesSectionComponent {
  services: Service[] = [
    {
      name: 'Yoga',
      description:
        'Encuentra tu equilibrio interior con nuestras clases de yoga. Mejora tu flexibilidad, reduce el estrés y fortalece tu mente y cuerpo.',
      price: '45€/mes',
      features: ['Flexibilidad', 'Paz Mental', 'Bienestar'],
      image: '/athletic-woman-exercising-gym-keep-fit.jpg',
    },
    {
      name: 'Pilates',
      description:
        'Fortalece tu core y mejora tu postura con Pilates. Ejercicios de bajo impacto que tonifican y esculpen tu cuerpo de manera efectiva.',
      price: '50€/mes',
      features: ['Core Fuerte', 'Postura', 'Tonificación'],
      image: '/athletic-woman-exercising-gym-keep-fit(1).jpg',
    },
    {
      name: 'CrossFit',
      description:
        'Entrenamiento funcional de alta intensidad. Desarrolla fuerza, resistencia y potencia con nuestros WODs diseñados por expertos.',
      price: '60€/mes',
      features: ['Alta Intensidad', 'Fuerza', 'Comunidad'],
      image: '/brunette-woman-doing-battle-rope-training.jpg',
    },
  ];
}
