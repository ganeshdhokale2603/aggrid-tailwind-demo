import { Component, signal, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { User, UserService } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './users.component.html',
})
export class UsersComponent implements OnInit {
  loading = signal(false);
  users = signal<User[]>([]);
  search = signal('');
  selectedUser = signal<any | null>(null);

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loading.set(true); // start spinner
    this.userService.getUsers().subscribe({
      next: (list) => {
        this.users.set(list);
        this.loading.set(false); // stop spinner
      },
      error: () => {
        this.loading.set(false); // stop on error also
      },
    });
  }

  filteredUsers = () => {
    return this.users().filter((u) =>
      (u.firstName + ' ' + u.lastName)
        .toLowerCase()
        .includes(this.search().toLowerCase())
    );
  };

  page = signal(1);
  pageSize = 6; // how many cards per page

  pagedUsers = computed(() => {
    const list = this.filteredUsers();
    const start = (this.page() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return list.slice(start, end);
  });

  totalPages = computed(() =>
    Math.ceil(this.filteredUsers().length / this.pageSize)
  );

  nextPage() {
    if (this.page() < this.totalPages()) {
      this.page.update((p) => p + 1);
    }
  }

  prevPage() {
    if (this.page() > 1) {
      this.page.update((p) => p - 1);
    }
  }

  openModal(user: any) {
    this.selectedUser.set(user);
  }

  closeModal() {
    this.selectedUser.set(null);
  }
}
