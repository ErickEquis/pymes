import { Component } from '@angular/core';

interface Plan {
  id: number;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [],
  templateUrl: './pricing.html',
  styleUrl: './pricing.scss'
})
export class PricingComponent {
  plans: Plan[] = [
    {
      id: 1,
      name: 'Básico',
      price: '$299',
      period: '/mes',
      description: 'Perfecto para empezar',
      features: ['Hasta 100 productos', '1 usuario', 'Tienda en línea', 'Soporte por email', 'Reportes básicos']
    },
    {
      id: 2,
      name: 'Profesional',
      price: '$599',
      period: '/mes',
      description: 'Para negocios en crecimiento',
      features: ['Productos ilimitados', '3 usuarios', 'Tienda + POS', 'Soporte prioritario', 'Reportes avanzados', 'WhatsApp Business', 'Email marketing'],
      popular: true
    },
    {
      id: 3,
      name: 'Premium',
      price: '$999',
      period: '/mes',
      description: 'Máximo rendimiento',
      features: ['Todo ilimitado', '10 usuarios', 'Multi-sucursal', 'Soporte 24/7', 'API personalizada', 'Capacitación incluida', 'Gerente de cuenta']
    }
  ];
}

