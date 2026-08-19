import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../services/user';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent {

  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);


  profileForm = this.fb.group({
    name: [''],
    email: [{ value: '', disabled: true }],
    role: [{ value: '', disabled: true }],
    age: [''],
    degree: [''],
    state: [''],
    country: ['']
  });

  ngOnInit() {

    this.userService.getProfile().subscribe((res: any) => {

      this.profileForm.patchValue({
        name: res.user.name,
        email: res.user.email,
        role: res.user.role,
        age: res.user.age,
        degree: res.user.degree,
        state: res.user.state,
        country: res.user.country
      });
    });
  }

  
updateProfile() {

  this.userService.updateProfile(this.profileForm.getRawValue()).subscribe({

    next: (res: any) => {

      localStorage.setItem('user', JSON.stringify(res.user));

      alert(res.message);
      this.router.navigate(['/admin/users']);
    },
    error: (err) => {
      alert(err.error.message);
    }
  });
}
}