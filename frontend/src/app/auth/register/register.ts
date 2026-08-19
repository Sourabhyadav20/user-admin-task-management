import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})

export class RegisterComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    age: ['', Validators.required],
    degree: [''],
    state: ['', Validators.required],
    country: ['', Validators.required]
  });

  onSubmit() {

    this.authService.register(this.registerForm.value).subscribe({

      next: (res: any) => {
        alert(res.message);
        this.router.navigate(['/login']);
      },

      error: (err) => {

  if (err.error.errors && err.error.errors.length > 0) {

    const messages = err.error.errors
      .map((e: any) => e.msg)
      .join('\n');

    alert(messages);

  } else {

    alert(err.error.message);

  }

}
    });
  }
}