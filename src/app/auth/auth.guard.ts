import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot, CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard {

  // Public pages that should not require login
  private PUBLIC_ROUTES = ['/contact', '/about'];

  constructor(private auth: AuthService, private router: Router) {}

  canActivate: CanActivateFn = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ) => {
    const url = state.url;

    // Allow public pages
    if (this.PUBLIC_ROUTES.includes(url)) {
      return true;
    }

    // Allow access if logged in
    if (this.auth.isLoggedIn()) {
      return true;
    }

    // If not logged in, redirect
    this.router.navigate(['/login']);
    return false;
  };
}
