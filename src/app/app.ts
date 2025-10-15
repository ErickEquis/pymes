import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { BenefitsComponent } from './components/benefits/benefits';
import { SolutionsComponent } from './components/solutions/solutions';
import { PricingComponent } from './components/pricing/pricing';
import { TestimonialsComponent } from './components/testimonials/testimonials';
import { CtaComponent } from './components/cta/cta';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    BenefitsComponent,
    SolutionsComponent,
    PricingComponent,
    TestimonialsComponent,
    CtaComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'Soluciones PyME';
}

