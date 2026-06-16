import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // In-memory array acting as our dynamic mock database for user records
  private registeredUsers = signal<User[]>(this.loadFromStorage('erp_users', []));

  // Holds the currently authenticated user session state
  private currentUser = signal<User | null>(this.loadFromStorage('erp_session', null));

  // Computed signals derived reactively from state changes
  isLoggedIn = computed(() => this.currentUser() !== null);
  getCurrentUser = computed(() => this.currentUser());

  register(newUser: User): boolean {
    const users = this.registeredUsers();
    if (users.some(u => u.email === newUser.email)) {
      return false; // User already exists
    }

    this.registeredUsers.update(prev => {
      const updated = [...prev, newUser];
      localStorage.setItem('erp_users', JSON.stringify(updated));
      return updated;
    });
    return true;
  }

  login(email: string, password: string): boolean {
    const user = this.registeredUsers().find(u => u.email === email && u.password === password);
    if (user) {
      const sessionUser = { id: user.id, name: user.name, email: user.email };
      this.currentUser.set(sessionUser);
      localStorage.setItem('erp_session', JSON.stringify(sessionUser));
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('erp_session');
  }

  private loadFromStorage<T>(key: string, defaultValue: T): T {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  }
}