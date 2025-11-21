import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridOptions, ICellRendererParams } from 'ag-grid-community';
import { UserService } from '../../services/user.service';
import { ThemeService } from '../../services/theme.service';
import { AuthService } from '../../auth/auth.service';


interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}
interface ApiResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule,HttpClientModule,FormsModule, AgGridAngular, RouterModule],
  providers: [UserService],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {


dark = false;

users = signal<any[]>([]);
filteredUsers = signal<any[]>([]);
filteredText = signal('');

  columnDefs: ColDef[] = [
    { field: 'id', headerName:'ID',sortable: true, filter: false, width: 130,
      valueGetter: (params) => {
        return `${params.data.id}-${params.data.first_name.substring(0,3).toUpperCase()}-99X`;
      }
     },
    {
  field: 'email',
  headerName: 'Email',
  sortable: true,
  filter: true,
  flex: 2,
  editable: (params) => params.context.isAdmin,
  cellRenderer: (params: ICellRendererParams) => {
    const email = params.value;
    if (params.context.isAdmin) {
      return `
        <div class="flex items-center justify-between gap-2">
          <span>${email}</span>
          <button onclick="window.editRow(${params.node.rowIndex})" class="text-blue-500 hover:text-blue-700 cursor-pointer">
            ✏️
          </button>
        </div>
      `;
    } else {
      return `<span>${email}</span>`;
    }
  }
},

    { field: 'first_name',headerName:'First Name', sortable: true, filter: true, flex: 1 },
    { field: 'last_name',headerName:'Last Name', sortable: true, filter: true, flex: 1 },
    {
      field: 'avatar',
      headerName: 'Profile Icon',
      sortable: true,
      filter: false,
      flex: 1,

      // Center header text
      headerClass: 'ag-center-header',

      // Center cell content
      cellClass: 'ag-center-cell',

      cellRenderer: (params: ICellRendererParams) => {
        return `
          <div class="flex items-center justify-center w-full h-full">
            <img
              src="${params.value}"
              class="w-10 h-10 rounded-full shadow-md border border-gray-300"
            />
          </div>
        `;
      }
    }


  ];

  gridOptions: GridOptions = {
    pagination:true,
    paginationPageSize:5,
    rowSelection:'single',
    rowClass: 'hover-animate-row',
    rowClassRules: {
      'ag-row-alt': (params) => (params.node?.rowIndex ?? 0) % 2 === 1
    },

    defaultColDef: {
      editable: false,
      sortable: true,
      filter: true,
    },
    context: {
      isAdmin: this.auth.getRole() === 'admin'
    }

  };


  constructor(public theme: ThemeService,
    public auth: AuthService,private userService: UserService) {
    this.fetchUsers();

    effect(() => {
      const  text = this.filteredText().trim();
      if (!text) {
        this.filteredUsers.set(this.users());
      }else {
        this.filteredUsers.set(
          this.users().filter(user =>
            user.first_name.includes(text) )
          );
      }
  }, { allowSignalWrites: true });
}

data = [
  {
    id: 7,
    email: "michael.lawson@reqres.in",
    first_name: "Michael",
    last_name: "Lawson",
    avatar: "https://reqres.in/img/faces/7-image.jpg"
  },
  {
    id: 8,
    email: "lindsay.ferguson@reqres.in",
    first_name: "Lindsay",
    last_name: "Ferguson",
    avatar: "https://reqres.in/img/faces/8-image.jpg"
  },
  {
    id: 9,
    email: "tobias.funke@reqres.in",
    first_name: "Tobias",
    last_name: "Funke",
    avatar: "https://reqres.in/img/faces/9-image.jpg"
  },
  {
    id: 10,
    email: "byron.fields@reqres.in",
    first_name: "Byron",
    last_name: "Fields",
    avatar: "https://reqres.in/img/faces/10-image.jpg"
  },
  {
    id: 11,
    email: "george.edwards@reqres.in",
    first_name: "George",
    last_name: "Edwards",
    avatar: "https://reqres.in/img/faces/11-image.jpg"
  },
  {
    id: 12,
    email: "rachel.howell@reqres.in",
    first_name: "Rachel",
    last_name: "Howell",
    avatar: "https://reqres.in/img/faces/12-image.jpg"
  },
  {
    id: 13,
    email: "byron.fields@reqres.in",
    first_name: "Byron1",
    last_name: "Fields",
    avatar: "https://reqres.in/img/faces/10-image.jpg"
  },
  {
    id: 14,
    email: "george.edwards@reqres.in",
    first_name: "George1",
    last_name: "Edwards",
    avatar: "https://reqres.in/img/faces/11-image.jpg"
  },
  {
    id: 15,
    email: "rachel.howell@reqres.in",
    first_name: "Rachel1",
    last_name: "Howell",
    avatar: "https://reqres.in/img/faces/12-image.jpg"
  }
];

fetchUsers() {
          this.users.set(this.data);
       this.filteredUsers.set(this.data);
}



}
