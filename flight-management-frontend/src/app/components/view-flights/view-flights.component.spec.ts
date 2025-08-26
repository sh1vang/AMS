import { Component, OnInit } from '@angular/core';
import { FlightService } from '../../services/flight.service';
import { Flight } from '../../models/flight.model';

@Component({
  selector: 'app-view-flights',
  templateUrl: './view-flights.component.html',
  styleUrls: ['./view-flights.component.css']
})
export class ViewFlightsComponent implements OnInit {

  flights: Flight[] = [];
  filteredFlights: Flight[] = [];
  searchCarrierName: string = '';
  loading: boolean = false;
  error: string = '';

  constructor(private flightService: FlightService) { }

  ngOnInit(): void {
    this.loadAllFlights();
  }

  loadAllFlights(): void {
    this.loading = true;
    this.error = '';
    this.flightService.getAllFlights().subscribe({
      next: (response) => {
        if (response.success) {
          this.flights = response.data;
          this.filteredFlights = [...this.flights];
        } else {
          this.error = 'No flights found';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = `Error loading flights: ${err?.message || 'Unknown error'}`;
        this.loading = false;
      }
    });
  }

  searchByCarrier(): void {
    if (!this.searchCarrierName.trim()) {
      this.filteredFlights = [...this.flights];
      this.error = '';
      return;
    }

    this.loading = true;
    this.error = '';
    this.flightService.getFlightsByCarrierName(this.searchCarrierName).subscribe({
      next: (response) => {
        if (response.success && response.data.length > 0) {
          this.filteredFlights = response.data;
          this.error = '';
        } else {
          this.filteredFlights = [];
          this.error = 'No flights found for this carrier';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = `Error searching flights: ${err?.message || 'Unknown error'}`;
        this.filteredFlights = [];
        this.loading = false;
      }
    });
  }

  clearSearch(): void {
    this.searchCarrierName = '';
    this.filteredFlights = [...this.flights];
    this.error = '';
  }

  getTotalSeats(flight: Flight): number {
    return (flight.seatCapacityBusiness || 0) +
           (flight.seatCapacityEconomy || 0) +
           (flight.seatCapacityExecutive || 0);
  }

  editFlight(flightId: number): void {
    console.log('Edit flight:', flightId);
    // Implement navigation to edit page
  }

  bookFlight(flightId: number): void {
    console.log('Book flight:', flightId);
    // Implement navigation to booking page
  }

  getNoFlightsMessage(): string {
    return this.searchCarrierName ?
      `No flights found for carrier "${this.searchCarrierName}"` :
      'No flights available at the moment.';
  }
}
