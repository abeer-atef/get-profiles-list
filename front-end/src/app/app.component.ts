import { Component } from '@angular/core';
import { ProfileListComponent } from './components/profile-list/profile-list.component';

@Component({
  selector: 'app-root',
  imports: [ ProfileListComponent ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'front-end';
}
