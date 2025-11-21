import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  imports: [CommonModule, FormsModule],
})
export class SettingsComponent {

  user = {
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Administrator',
  };

  notifications = {
    email: true,
    sms: false,
    marketing: true,
    systemAlerts: false,
  };
}
