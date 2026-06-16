import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Visibility toggle states
  showPassword = signal<boolean>(false);
  showConfirmPassword = signal<boolean>(false);
  errorMessage = signal<string>('');

  signupForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: this.passwordMatchValidator });

  // Compute password strength rating live from user keystrokes
  passwordStrength = computed(() => {
    const password = this.signupForm.value?.password || '';
    if (!password) return { text: '', class: '', width: '0%' };

    let score = 0;
    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {
      case 1: return { text: 'Weak', class: 'bg-danger', width: '25%' };
      case 2: return { text: 'Fair', class: 'bg-warning', width: '50%' };
      case 3: return { text: 'Good', class: 'bg-info', width: '75%' };
      case 4: return { text: 'Strong', class: 'bg-success', width: '100%' };
      default: return { text: 'Weak', class: 'bg-danger', width: '25%' };
    }
  });

  passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  togglePasswordVisibility() { this.showPassword.update(v => !v); }
  toggleConfirmPasswordVisibility() { this.showConfirmPassword.update(v => !v); }

  onSubmit() {
    if (this.signupForm.invalid) return;

    const { name, email, password } = this.signupForm.value;
    const success = this.authService.register({ id: crypto.randomUUID(), name, email, password });

    if (success) {
      this.router.navigate(['/auth/login']);
    } else {
      this.errorMessage.set('This email address is already registered!');
    }
  }
}
