import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User, UserRole, CustomerCategory } from '../../models/user.model';

@Component({
  selector: 'app-customer-registration',
  templateUrl: './customer-registration.html',
  styleUrls: ['./customer-registration.css']
})
export class CustomerRegistrationComponent {
  registrationForm: FormGroup;
  message: string = '';
  messageType: string = '';
  isLoading = false;

  userRoles = Object.values(UserRole);
  customerCategories = Object.values(CustomerCategory);

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.registrationForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      role: [UserRole.CUSTOMER, Validators.required],
      customerCategory: [CustomerCategory.REGULAR, Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^\+?\d{10,15}$/)]],
      emailId: ['', [Validators.required, Validators.email]],
      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
      dob: ['', Validators.required],
      createdAt: [new Date().toISOString().split('T')[0]] // set current date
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
    const user: User = this.registrationForm.value;

    this.userService.registerUser(user).subscribe({
      next: (res) => {
        if (res.success) {
          this.message = 'User registered successfully!';
          this.messageType = 'success';
          this.registrationForm.reset();
          this.registrationForm.patchValue({ role: UserRole.CUSTOMER, customerCategory: CustomerCategory.REGULAR });
        } else {
          this.message = res.message;
          this.messageType = 'error';
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.message = err?.error?.message || 'Server error occurred';
        this.messageType = 'error';
        this.isLoading = false;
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
