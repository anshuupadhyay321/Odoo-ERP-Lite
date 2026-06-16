import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  loginData = { email: '', password: '' };
  showPassword = signal<boolean>(false);
  errorMessage = signal<string>('');

  togglePasswordVisibility() { this.showPassword.update(v => !v); }

  onLogin() {
    const success = this.authService.login(this.loginData.email, this.loginData.password);
    if (success) {
      this.router.navigate(['/employees']);
    } else {
      this.errorMessage.set('Invalid email or password credentials.');
    }
  }
}
