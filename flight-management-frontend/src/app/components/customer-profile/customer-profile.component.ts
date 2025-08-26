import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-profile',
  templateUrl: './customer-profile.component.html',
  styleUrls: ['./customer-profile.component.css']
})
export class CustomerProfileComponent implements AfterViewInit {
  userName: string = '';
  userRole: string = '';
  userId: number | null = null;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.userId = Number(sessionStorage.getItem('userId')) || null;
      this.userName = sessionStorage.getItem('userName') || '';
      this.userRole = sessionStorage.getItem('userRole') || '';

      console.log('Profile Loaded:', this.userId, this.userName, this.userRole);

      if (!this.userId || !this.userName || !this.userRole) {
        console.warn('Session missing, redirecting to login');
        this.router.navigate(['/login']);
      }
    }
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.clear();
    }
    this.router.navigate(['/login']);
  }
}
