import { Component, OnInit } from '@angular/core';
import { BookFlightService, BookFlightResponse } from '../../services/book-flight.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-bookings',
  templateUrl: './view-bookings.component.html',
  styleUrls: ['./view-bookings.component.css']
})
export class ViewBookingsComponent implements OnInit {
  bookings: BookFlightResponse[] = [];
  loading = false;
  error = '';
  userId!: number; // will be initialized in ngOnInit
  cancellingBooking: number | null = null;

  constructor(
    private bookingService: BookFlightService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const storedUserId = sessionStorage.getItem('userId');
    if (storedUserId) {
      this.userId = +storedUserId;
    } else {
      // No user logged in
      this.router.navigate(['/login']);
      return;
    }
    this.loadUserBookings();
  }

  loadUserBookings(): void {
    this.loading = true;
    this.error = '';

    this.bookingService.getUserBookings(this.userId).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.bookings = response.data;
        } else {
          this.error = response.message || 'Failed to load bookings';
        }
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error loading bookings. Please try again.';
        this.loading = false;
        console.error('Error loading bookings:', error);
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'BOOKED': return 'status-booked';
      case 'CANCELLED': return 'status-cancelled';
      case 'COMPLETED': return 'status-completed';
      case 'PENDING': return 'status-pending';
      default: return 'status-default';
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  }

  formatDateTime(dateTimeString: string): string {
    if (!dateTimeString) return '';
    const date = new Date(dateTimeString);
    return date.toLocaleString();
  }

  formatAmount(amount: number): string {
    return `$${amount.toFixed(2)}`;
  }

  onUserIdChange(): void {
    this.loadUserBookings();
  }

  goToBookFlight(): void {
    this.router.navigate(['/book-flight']);
  }

  cancelBooking(bookingId: number): void {
    if (!confirm('Are you sure you want to cancel this booking?')) return;

    this.cancellingBooking = bookingId;

    this.bookingService.cancelBooking(bookingId).subscribe({
      next: (response: any) => {
        if (response.success) {
          const cancelledBooking = response.data;
          const index = this.bookings.findIndex(b => b.bookingId === bookingId);
          if (index !== -1) {
            this.bookings[index] = {
              ...this.bookings[index],
              bookingStatus: cancelledBooking.bookingStatus,
              refundAmount: cancelledBooking.refundAmount,
              refundPercentage: cancelledBooking.refundPercentage
            };
          }
          alert(`Booking cancelled successfully! Refund amount: $${cancelledBooking.refundAmount.toFixed(2)} (${cancelledBooking.refundPercentage}%)`);
        } else {
          this.error = response.message || 'Failed to cancel booking';
          alert('Error cancelling booking: ' + this.error);
        }
        this.cancellingBooking = null;
      },
      error: (error) => {
        this.error = 'Error cancelling booking. Please try again.';
        this.cancellingBooking = null;
        alert('Error cancelling booking: ' + this.error);
        console.error('Error cancelling booking:', error);
      }
    });
  }
}
