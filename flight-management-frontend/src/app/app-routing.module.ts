import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import all components
import { LoginComponent } from './components/login/login.component';
import { AdminRegistrationComponent } from './components/admin-registration/admin-registration';
import { CustomerRegistrationComponent } from './components/customer-registration/customer-registration';
import { CarrierRegistrationComponent } from './components/carrier-registration/carrier-registration';
import { FlightRegistrationComponent } from './components/flight-registration/flight-registration.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { CustomerDashboardComponent } from './components/customer-dashboard/customer-dashboard.component';
import { ViewFlightsComponent } from './components/view-flights/view-flights.component';
import { ViewBookingsComponent } from './components/view-bookings/view-bookings.component';
import { BookFlightComponent } from './components/book-flight/book-flight.component';
import { UpdateFlightComponent } from './components/update-flight/update-flight.component';
import { UpdateCarrierComponent } from './components/update-carrier/update-carrier.component';
import { CustomerProfileComponent } from './components/customer-profile/customer-profile.component';
import { HomeComponent } from './components/home/home.component';
// const routes: Routes = [
//   // Default route - redirect to login
//   // { path: '', redirectTo: '/login', pathMatch: 'full' },
//    { path: '', redirectTo: '/home', pathMatch: 'full' },
  
  
//   // Authentication routes
//   { path: 'login', component: LoginComponent },
//   { path: 'admin-registration', component: AdminRegistrationComponent },
//   { path: 'customer-registration', component: CustomerRegistrationComponent },
  
//   // Admin routes
//   { path: 'admin-dashboard', component: AdminDashboardComponent },
//   { path: 'carrier-registration', component: CarrierRegistrationComponent },
//   { path: 'flight-registration', component: FlightRegistrationComponent },
//   { path: 'update-carrier', component: UpdateCarrierComponent },
//   // { path: 'update-flight', component: UpdateFlightComponent },
//   { path: 'update-flight/:id', component: UpdateFlightComponent },
//   // { path: 'update-carrier/:id', component: UpdateCarrierComponent },
  
//   // Customer routes
//   { path: 'customer-dashboard', component: CustomerDashboardComponent },
//   { path: 'view-flights', component: ViewFlightsComponent },
//   { path: 'book-flight/:id', component: BookFlightComponent },
//   { path: 'view-bookings', component: ViewBookingsComponent },
//   { path: 'customer-profile', component: CustomerProfileComponent },
//   // Catch all route - redirect to login
//   { path: '**', redirectTo: '/login' }
// ];

const routes: Routes = [
  // Default route - redirect to home
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  // Home route
  { path: 'home', component: HomeComponent },

  // Authentication routes
  { path: 'login', component: LoginComponent },
  { path: 'admin-registration', component: AdminRegistrationComponent },
  { path: 'customer-registration', component: CustomerRegistrationComponent },

  // Admin routes
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'carrier-registration', component: CarrierRegistrationComponent },
  { path: 'flight-registration', component: FlightRegistrationComponent },
  { path: 'update-carrier', component: UpdateCarrierComponent },
  { path: 'update-flight/:id', component: UpdateFlightComponent },

  // Customer routes
  { path: 'customer-dashboard', component: CustomerDashboardComponent },
  { path: 'view-flights', component: ViewFlightsComponent },
  { path: 'book-flight/:id', component: BookFlightComponent },
  { path: 'view-bookings', component: ViewBookingsComponent },
  { path: 'customer-profile', component: CustomerProfileComponent },

  // Catch all route - redirect to home (instead of login now)
  { path: '**', redirectTo: '/home' }
];


// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule]
// })
@NgModule({
  imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }

// export class AppRoutingModule { }
