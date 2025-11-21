import { AfterViewInit, Component } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent  implements AfterViewInit {
ngAfterViewInit() {
    new Chart("usersChart", {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
          label: 'Users',
          data: [500, 700, 800, 600, 900, 1200]
        }]
      }
    });

    new Chart("salesChart", {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
          label: 'Sales ($)',
          data: [2000, 2500, 1800, 3000, 3500, 4000]
        }]
      }
    });
  }
}
