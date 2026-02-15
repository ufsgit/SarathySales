import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private router: Router) { }

  onLogin() {
    if (this.email.toLowerCase().includes('admin')) {
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.router.navigate(['/user-home']);
    }
  }
}
