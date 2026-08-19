import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from "../../environments/environments";

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getUsers() {
    return this.http.get(`${this.apiUrl}/admin/users`);
  }

  addUser(data: any) {
    return this.http.post(`${this.apiUrl}/admin/users`, data);
  }

  updateUser(id: string, data: any) {
    return this.http.put(`${this.apiUrl}/admin/users/${id}`, data);
  }

  deleteUser(id: string) {
    return this.http.delete(`${this.apiUrl}/admin/users/${id}`);
  }

  getProfile() {
  return this.http.get(`${this.apiUrl}/user/profile`);
}

  updateProfile(data: any) {
  return this.http.put(`${this.apiUrl}/user/profile`, data);
}
}