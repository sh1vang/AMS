import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { NavigationComponent } from './components/navigation/navigation.component';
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

@NgModule({
  declarations: [
    AppComponent,
    NavigationComponent,
    LoginComponent,
    AdminRegistrationComponent,
    CustomerRegistrationComponent,
    CarrierRegistrationComponent,
    FlightRegistrationComponent,
    AdminDashboardComponent,
    CustomerDashboardComponent,
    ViewFlightsComponent,
    ViewBookingsComponent,
    BookFlightComponent,
    UpdateFlightComponent,
    UpdateCarrierComponent,
    CustomerProfileComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
