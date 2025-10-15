import { Component } from '@angular/core';

interface Testimonial {
  id: number;
  name: string;
  business: string;
  text: string;
  initials: string;
  color: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Ana García',
      business: 'Boutique María',
      text: 'En 3 meses aumentamos nuestras ventas un 45%. La plataforma es súper fácil de usar y el soporte es excelente.',
      initials: 'AG',
      color: '#ff6b35'
    },
    {
      id: 2,
      name: 'Carlos Mendoza',
      business: 'Ferretería El Progreso',
      text: 'Ahorramos más de 10 horas a la semana en tareas administrativas. Ahora podemos enfocarnos en atender mejor a nuestros clientes.',
      initials: 'CM',
      color: '#00b894'
    },
    {
      id: 3,
      name: 'Laura Ruiz',
      business: 'Pastelería Dulce Hogar',
      text: 'Los reportes me ayudan a entender mi negocio. Ahora sé exactamente qué productos vender más y cuándo.',
      initials: 'LR',
      color: '#74b9ff'
    }
  ];
}

