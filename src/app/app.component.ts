import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ThemeService } from './services/theme.service';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  dark = false;
isMenuOpen = false;
sidebarCollapsed = false;
  constructor(public theme: ThemeService,public auth: AuthService) {}

 toggleTheme() {
   this.theme.toggleTheme();

  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // get menu() {
  //   const role = this.auth.getRole();

  //   return role === 'admin'
  //     ? [
  //         { label: 'Dashboard', link: '/dashboard' },
  //         { label: 'Users', link: '/users' },
  //         { label: 'Settings', link: '/settings' },
  //       ]
  //     : [
  //         { label: 'Dashboard', link: '/dashboard' },
  //         { label: 'Profile', link: '/profile' },
  //       ];
  // };


  // Menu items will be filtered based on logged-in user role
  menu = [
    { label: 'Home', link: '/home', roles: ['admin', 'user'] },
    { label: 'Contact', link: '/contact', roles: ['admin'] },
    { label: 'Settings', link: '/settings', roles: ['admin'] },
    { label: 'Reports', link: '/reports', roles: ['admin', 'user'] },
    { label: 'About', link: '/about', roles: ['admin', 'user'] },
    { label: 'Users', link: '/users', roles: ['admin', 'user'] },
  ];

  get filteredMenu() {
  const role = this.auth.getRole();
  return this.menu.filter(item => item.roles.includes(role!));
}
}
