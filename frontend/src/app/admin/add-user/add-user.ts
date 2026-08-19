import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';      
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css'
})
export class AddUserComponent {

  private fb = inject(FormBuilder);                 
  private userService = inject(UserService);
  private router = inject(Router);

  addUserForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['user', Validators.required],
    age: [''],
    degree: [''],
    state: [''],
    country: ['']
  });

  onSubmit() {

    if (this.addUserForm.invalid) return;                                     

    this.userService.addUser(this.addUserForm.value).subscribe({            
      next: (res: any) => {
        alert(res.message);
        this.router.navigate(['/admin/users']);
      },
      error: (err) => {
        alert(err.error.message);
      }
    });
  }
}