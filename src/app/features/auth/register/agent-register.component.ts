import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-agent-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './agent-register.component.html',
  styleUrls: ['./agent-register.component.scss'],
})
export class AgentRegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly successMessage = signal('');
  readonly errorMessage = signal('');
  readonly submitted = signal(false);

  registerForm = this.fb.group(
    {
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      aadhaarDocumentUrl: ['', [Validators.required]],
      panDocumentUrl: ['', [Validators.required]],
    },
    { validators: passwordMatchValidator },
  );

  onSubmit(): void {
    this.submitted.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.errorMessage.set('Please fill all required fields correctly before submitting.');
      return;
    }

    const value = this.registerForm.getRawValue();

    this.loading.set(true);

    this.authService
      .registerAgent({
        fullName: value.fullName ?? '',
        phone: value.phone ?? '',
        email: value.email ?? '',
        password: value.password ?? '',
        aadhaarDocumentUrl: value.aadhaarDocumentUrl ?? '',
        panDocumentUrl: value.panDocumentUrl ?? '',
      })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.successMessage.set(
            'Agent registration submitted successfully. Login is allowed after admin approval.',
          );
          setTimeout(() => this.router.navigate(['/login']), 1500);
        },
        error: (error) => {
          this.errorMessage.set(error?.error?.message || 'Agent registration failed.');
        },
      });
  }

  shouldShowError(controlName: keyof typeof this.registerForm.controls): boolean {
    const control = this.registerForm.controls[controlName];
    return control.invalid && (control.touched || this.submitted());
  }
}
