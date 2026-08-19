import { Component, inject, OnInit } from '@angular/core'; 
import { Router, RouterLink } from '@angular/router'; 
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common'; 
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser: any = null;                                   

  ngOnInit() {
    this.currentUser = this.authService.getUser();            
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

