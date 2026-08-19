import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user';                              

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './edit-user.html',
  styleUrl: './edit-user.css'
})

export class EditUserComponent {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);                                 
  private router = inject(Router);
  private userService = inject(UserService);

  id = '';                                                                

  editForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    role: ['', Validators.required],
    age: ['', Validators.required],
    degree: [''],
    country: ['', Validators.required],
    state: ['', Validators.required]
  });

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';                                   

    this.userService.getUsers().subscribe((res: any) => {                                       
      const user = res.users.find((u: any) => u._id === this.id);                                 

      if (user) {
        this.editForm.patchValue({
          name: user.name,
          email: user.email,
          role: user.role,
          age: user.age,
          degree: user.degree,
          state: user.state,
          country: user.country,
        });
      }
    });
  }

  updateUser() {
    if (this.editForm.invalid) return;

    this.userService.updateUser(this.id, this.editForm.value).subscribe({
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