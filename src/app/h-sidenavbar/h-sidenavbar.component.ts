import { Component } from '@angular/core';
import { LeftNavComponent } from '../left-nav/left-nav.component';

@Component({
  selector: 'app-h-sidenavbar',
  standalone: true,
  imports: [LeftNavComponent],
  templateUrl: './h-sidenavbar.component.html',
  styleUrl: './h-sidenavbar.component.css'
})
export class HSidenavbarComponent {

}
