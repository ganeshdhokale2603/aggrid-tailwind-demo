import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  auth = inject(AuthService);
  router = inject(Router);

  role = '';

  login() {
    if (!this.role) return;

    this.auth.login(this.role);
    this.router.navigate(['/']);
  }
}
