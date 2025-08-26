import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User, UserRole } from '../../models/user.model';

@Component({
  selector: 'app-admin-registration',
  templateUrl: './admin-registration.html',
  styleUrls: ['./admin-registration.css']
})
export class AdminRegistrationComponent {
  registrationForm: FormGroup;
  message: string = '';
  messageType: string = '';
  isLoading = false;

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.registrationForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^\+?\d{10,15}$/)]],
      emailId: ['', [Validators.required, Validators.email]],
      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
      dob: ['', Validators.required],
      createdAt: [new Date().toISOString().split('T')[0]] // today's date
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  onSubmit() {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.message = '';
    this.messageType = '';

    // Always force role to ADMIN
    const admin: User = {
      ...this.registrationForm.value,
      role: UserRole.ADMIN
    };

    this.userService.registerAdmin(admin).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.message = 'Administrator registered successfully!';
          this.messageType = 'success';
          this.registrationForm.reset();
        } else {
          this.message = res.message || 'Registration failed';
          this.messageType = 'error';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.message = err?.error?.message || 'Server error occurred';
        this.messageType = 'error';
      }
    });
  }

  hasError(field: string): boolean {
    const control = this.registrationForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(field: string): string {
    switch (field) {
      case 'userName': return 'Username is required';
      case 'password': return 'Password is required';
      case 'confirmPassword': return 'Confirm Password is required';
      case 'emailId': return 'Email is required';
      case 'phone': return 'Phone Number is required';
      case 'address1': return 'Address Line 1 is required';
      case 'city': return 'City is required';
      case 'state': return 'State is required';
      case 'zipCode': return 'ZIP Code is required';
      case 'dob': return 'Date of Birth is required';
      default: return 'This field is required';
    }
  }

  clearMessage() {
    this.message = '';
    this.messageType = '';
  }
}
