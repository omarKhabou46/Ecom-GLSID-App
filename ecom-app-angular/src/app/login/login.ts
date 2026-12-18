import {Component, inject} from '@angular/core';
import {Auth} from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  username: string = '';
  password: string = '';

  private readonly authService = inject(Auth);


  login() {
    this.authService.login(this.username, this.password).subscribe({
      next: data => {
        console.log(data);
      }
    })
  }
}
