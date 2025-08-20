import { Component } from "@angular/core";
import { HeroComponent } from "./components/hero-section/hero.component";
import { InsurancePageComponent } from "./components/insurance-page/insurance-page";
import { FooterComponent } from "./shared/footer/footer.component";
import { NavbarComponent } from "./shared/navbar/navbar.component";




@Component ({
  selector: 'app-root',
  standalone: true,
  imports: [FooterComponent, HeroComponent, InsurancePageComponent, NavbarComponent], 
  templateUrl: './app.component.html',
 
})
export class AppComponent {}
