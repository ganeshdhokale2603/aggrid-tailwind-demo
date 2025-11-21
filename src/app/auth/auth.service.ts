import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private loggedIn = signal(false);
  private userRole = signal<string | null>(null);
  constructor(private router: Router) {}

  login(role: string) {
    this.loggedIn.set(true);
    this.userRole.set(role);
  }

  logout() {
    this.loggedIn.set(false);
    this.userRole.set(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn() {
    return this.loggedIn();
  }

  getRole() {
    return this.userRole();
  }
}
