import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  imports: [CommonModule],
})
export class ReportsComponent {

  summaryCards = [
    { title: 'Total Users', value: 1243, change: '+12%' },
    { title: 'Active Sessions', value: 342, change: '+4%' },
    { title: 'Revenue', value: '$18,400', change: '+8%' },
    { title: 'Errors Logged', value: 29, change: '-5%' },
  ];

  reportData = [
    { id: 1, name: 'Login Activity', status: 'Completed', date: '2024-01-05' },
    { id: 2, name: 'Billing Report', status: 'Pending', date: '2024-01-03' },
    { id: 3, name: 'User Growth', status: 'Completed', date: '2024-01-01' },
    { id: 4, name: 'Audit Logs', status: 'Processing', date: '2024-01-04' },
  ];
}
