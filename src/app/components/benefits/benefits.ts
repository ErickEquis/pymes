import { Component } from '@angular/core';

interface Benefit {
  id: number;
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [],
  templateUrl: './benefits.html',
  styleUrl: './benefits.scss'
})
export class BenefitsComponent {
  benefits: Benefit[] = [
    {
      id: 1,
      icon: '⚡',
      title: 'Fácil de usar',
      description: 'Configura tu negocio en minutos. Sin conocimientos técnicos necesarios.'
    },
    {
      id: 2,
      icon: '💰',
      title: 'Precios justos',
      description: 'Planes accesibles para cualquier PyME. Paga solo lo que necesitas.'
    },
    {
      id: 3,
      icon: '📱',
      title: 'Desde cualquier lugar',
      description: 'Accede desde tu celular, tablet o computadora. 100% en la nube.'
    },
    {
      id: 4,
      icon: '🤝',
      title: 'Soporte en español',
      description: 'Equipo mexicano listo para ayudarte. Respuesta en menos de 2 horas.'
    },
    {
      id: 5,
      icon: '🔒',
      title: 'Tus datos seguros',
      description: 'Respaldos automáticos diarios. Cumplimos con todas las normas.'
    },
    {
      id: 6,
      icon: '📊',
      title: 'Reportes claros',
      description: 'Entiende tu negocio con reportes simples y visuales. Sin complicaciones.'
    }
  ];
}

