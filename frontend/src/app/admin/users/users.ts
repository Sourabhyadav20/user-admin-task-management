import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {

  private cdr = inject(ChangeDetectorRef);                       

  private userService = inject(UserService);

  users: any[] = [];

  constructor() {
  console.log("Users Constructor");
}

ngOnInit() {
  console.log("Users OnInit");
  this.loadUsers();
}

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (res: any) => {
        console.log("API response",res);
        this.users = res.users;
        this.cdr.detectChanges();
        console.log(this.users);
        console.log("User Length", this.users.length);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  deleteUser(id: string) {

  const confirmDelete = confirm("Are you sure you want to delete this user?");

  if (!confirmDelete) return;

  this.userService.deleteUser(id).subscribe({

    next: (res: any) => {
      alert(res.message);
      this.loadUsers();
    },
    error: (err) => {
      alert(err.error.message);
    }
  });
}
}





