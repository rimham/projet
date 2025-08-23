import { Component } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'] 
})
export class HeroComponent {
onStats($event: Event) {
throw new Error('Method not implemented.');
}
onRight($event: Event) {
throw new Error('Method not implemented.');
}
onLeft($event: Event) {
throw new Error('Method not implemented.');
}
}
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('fadeLeft', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('900ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('fadeRight', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('900ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]

export class InsuranceHeroComponent {
onStats($event: Event) {
throw new Error('Method not implemented.');
}
onLeft($event: Event) {
throw new Error('Method not implemented.');
}
onRight($event: Event) {
throw new Error('Method not implemented.');
}
}
