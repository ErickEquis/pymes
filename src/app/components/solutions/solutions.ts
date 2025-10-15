import { Component } from '@angular/core';

@Component({
  selector: 'app-solutions',
  standalone: true,
  imports: [],
  templateUrl: './solutions.html',
  styleUrl: './solutions.scss'
})
export class SolutionsComponent {
  solutions = [
    {
      id: 1,
      icon: '🛒',
      title: 'Vende en línea',
      features: ['Tienda web profesional', 'Pagos seguros', 'Envíos automatizados', 'Inventario en tiempo real'],
      color: '#ff6b35'
    },
    {
      id: 2,
      icon: '📋',
      title: 'Gestiona tu negocio',
      features: ['Control de inventario', 'Facturación electrónica', 'Punto de venta (POS)', 'Reportes de ventas'],
      color: '#00b894'
    },
    {
      id: 3,
      icon: '👥',
      title: 'Atrae más clientes',
      features: ['WhatsApp Business', 'Email marketing', 'Programa de lealtad', 'Redes sociales'],
      color: '#74b9ff'
    }
  ];
}

