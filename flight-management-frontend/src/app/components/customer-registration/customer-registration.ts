import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

import { UserService } from '../../services/user.service';
import { User, UserRole, CustomerCategory } from '../../models/user.model';

@Component({
  selector: 'app-customer-registration',
  templateUrl: './customer-registration.html',
  styleUrls: ['./customer-registration.css']
})
export class CustomerRegistrationComponent implements OnInit {
  registrationForm: FormGroup;
  userRoles = Object.values(UserRole);
  customerCategories = Object.values(CustomerCategory);
  isLoading = false;
  message = '';
  messageType = '';
   showPassword = false;
  showConfirmPassword = false;


   states: string[] = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry"
  ];


  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {
    this.registrationForm = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50), Validators.pattern(/^[A-Za-z0-9._-]+$/)]],
      // password: ['', [Validators.required, Validators.minLength(6)]],
     password: ['', [
  Validators.required,
  Validators.minLength(6),
  Validators.pattern(/^(?=.*[\W_])(?!.*\s).{6,}$/) 
]],

      confirmPassword: ['', [Validators.required]],
       role: ['CUSTOMER'],
      customerCategory: [CustomerCategory.REGULAR, Validators.required],

      // Phone: E.164 + custom invalid checks
      phone: ['', [
        Validators.required,
        Validators.pattern(/^(?!([0-9])\1{9})(?!1234567890)(?!([0-9])\2{2})([6-9][0-9]{9})$/)
,
        // Validators.pattern(/^\+?[1-9]\d{1,14}$/),          // general valid phone
        // Validators.pattern(/^(?!([0-9])\1{9})(?!1234567890)\d{10}$/) // reject 1111111111, 1234567890
      ]],

     emailId: ['', [
  Validators.required,
  Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/)
]],

      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],

      // ZIP: US style (12345 or 12345-6789)
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{6}(-\d{4})?$/)]],

      // DOB: required + custom validator
      dob: ['', [Validators.required, this.minAgeValidator(16)]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    // Default values
    this.registrationForm.patchValue({
      role: UserRole.CUSTOMER,
      customerCategory: CustomerCategory.REGULAR
    });
  }

  /**
   * Custom validator to check if passwords match
   */
  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    if (confirmPassword && confirmPassword.errors) {
      delete confirmPassword.errors['passwordMismatch'];
      if (Object.keys(confirmPassword.errors).length === 0) {
        confirmPassword.setErrors(null);
      }
    }
    
    return null;
  }

   get passwordStrength(): string {
    const pwd = this.registrationForm.get('password')?.value || '';
    if (pwd.length < 6) return 'Weak';
    if (/^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(pwd)) return 'Strong';
    return 'Medium';
  }

  /**
   * Custom DOB validator (future date + minimum age)
   */
  minAgeValidator(minAge: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const dob = new Date(control.value);
      const today = new Date();

      // Future date check
      if (dob > today) {
        return { futureDate: true };
      }

      // Calculate age
      let age = today.getFullYear() - dob.getFullYear();
      const m = today.getMonth() - dob.getMonth();
      const d = today.getDate() - dob.getDate();
      if (m < 0 || (m === 0 && d < 0)) {
        age--;
      }

      return age < minAge ? { minAge: true } : null;
    };
  }

  /**
   * Handle form submission
   */
  onSubmit() {
    if (this.registrationForm.valid) {
      this.isLoading = true;
      this.message = '';
      
      const formValue = this.registrationForm.value;
      const user: User = {
        userName: formValue.userName,
        password: formValue.password,
        role: formValue.role,
        customerCategory: formValue.customerCategory,
        phone: formValue.phone,
        emailId: formValue.emailId,
        address1: formValue.address1,
        address2: formValue.address2,
        city: formValue.city,
        state: formValue.state,
        zipCode: formValue.zipCode,
        dob: formValue.dob
      };

      this.userService.registerUser(user).subscribe({
        next: (response) => {
          if (response.success) {
            this.message = 'User registered successfully!';
            this.messageType = 'success';
            this.registrationForm.reset();
            this.registrationForm.patchValue({
              role: UserRole.CUSTOMER,
              customerCategory: CustomerCategory.REGULAR
            });
          } else {
            this.message = response.message || 'Registration failed';
            this.messageType = 'error';
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Registration error:', error);
          this.message = error.error?.message || 'An error occurred during registration';
          this.messageType = 'error';
          this.isLoading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  /**
   * Mark all form controls as touched to trigger validation display
   */
  markFormGroupTouched() {
    Object.keys(this.registrationForm.controls).forEach(key => {
      const control = this.registrationForm.get(key);
      control?.markAsTouched();
    });
  }

  /**
   * Check if a field has validation errors
   */
  hasError(fieldName: string): boolean {
    const field = this.registrationForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  /**
   * Get error message for a field
   */
  getErrorMessage(fieldName: string): string {
    const field = this.registrationForm.get(fieldName);
    if (field && field.errors) {
      if (field.errors['required']) {
        return `${this.getFieldDisplayName(fieldName)} is required`;
      }
      if (field.errors['minlength']) {
        return `${this.getFieldDisplayName(fieldName)} must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
      if (field.errors['maxlength']) {
        return `${this.getFieldDisplayName(fieldName)} must be at most ${field.errors['maxlength'].requiredLength} characters`;
      }

      if (fieldName === 'emailId') {
  if (field.errors['required']) {
    return 'Email is required';
  }
  if (field.errors['pattern']) {
    return 'Email must be valid and end with .com';
  }
}


      if (field.errors['pattern']) {
        if (fieldName === 'phone') {
          return 'Please enter a valid phone number';
        }
        if (fieldName === 'zipCode') {
          return 'Please enter a valid ZIP code (e.g., 123456 or 123456-667891)';
        }
      }
      
       if (fieldName === 'password') {
  if (field.errors['required']) {
    return 'Password is required';
  }
  if (field.errors['minlength']) {
    return 'Password must be at least 6 characters long';
  }
  if (field.errors['pattern']) {
    return 'Password must include at least one special character and no spaces';
  }
}


      if (field.errors['passwordMismatch']) {
        return 'Passwords do not match';
      }
      if (fieldName === 'dob') {
        if (field.errors['futureDate']) {
          return 'Date of birth cannot be in the future';
        }
        if (field.errors['minAge']) {
          return 'You must be at least 16 years old';
        }
      }
    }
    return '';
  }

  /**
   * Get display name for form fields
   */
  getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      userName: 'Username',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      role: 'Role',
      customerCategory: 'Customer Category',
      phone: 'Phone Number',
      emailId: 'Email',
      address1: 'Address Line 1',
      address2: 'Address Line 2',
      city: 'City',
      state: 'State',
      zipCode: 'ZIP Code',
      dob: 'Date of Birth'
    };
    return displayNames[fieldName] || fieldName;
  }

  /**
   * Clear message
   */
  clearMessage() {
    this.message = '';
    this.messageType = '';
  }
}
