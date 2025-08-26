// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-root',
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent {
//   title = 'flight-management-frontend';
// }
import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'flight-management-frontend';
  showNav = true;  // flag to control nav visibility

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        // Hide navigation on dashboard pages (adjust routes as needed)
        if (
          event.url.includes('customer-dashboard') ||
          event.url.includes('admin-dashboard') ||
          event.url.includes('carrier-dashboard') ||
          event.url.includes('view-flights') ||
          event.url.includes('view-bookings') ||
          event.url.includes('book-flight') ||
          event.url.includes('customer-profile')||
          event.url.includes('flight-registration') ||
          event.url.includes('carrier-registration') ||
          event.url.includes('update-flight') ||
          event.url.includes('update-carrier') ||
          event.url.includes('admin-registration') ||
          event.url.includes('customer-registration')||
          event.url.includes('login')

     
     
        ) {
          this.showNav = false;
        } else {
          this.showNav = true;
        }
      }
    });
  }
}
