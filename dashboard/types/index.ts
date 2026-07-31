// export interface BookingStats {
//   totalBookings: number;
//   pendingRequests: number;
//   cancelledBookings: number;
// }

// export interface SalesDataPoint {
//   value: number;
//   percentage: number;
// }

// export interface NavItem {
//   label: string;
//   href: string;
//   icon: string;
// }

// export interface Hotel {
//   id: string;
//   name: string;
//   location: string;
//   price: number;
//   rating: number;
//   image?: string;
// }

// export interface Booking {
//   id: string;
//   hotelName: string;
//   guestName: string;
//   checkIn: string;
//   checkOut: string;
//   status: "confirmed" | "pending" | "cancelled";
//   amount: number;
// }

export interface BookingStats {
  totalBookings: number;
  pendingRequests: number;
  cancelledBookings: number;
}

export interface MonthlyBooking {
  month: string;
  tours: number;
  hotels: number;
  flights: number;
  cars: number;
}

export interface TourBooking {
  id: number;
  user_id: number;
  tour_id: number;
  numbers: number;
  total_price_tour: number;
  created_at: string;
  updated_at: string;
}

export interface HotelBooking {
  id: number;
  user_id: number;
  hotel_id: number;
  numbers: number;
  bookingStatus: string;
  total_price: number;
  created_at: string;
  updated_at: string;
}

export interface FlightBooking {
  id: number;
  user_id: number;
  flight_id: number;
  numbers: number;
  bookingStatus: string;
  total_price: number;
  created_at: string;
  updated_at: string;
}

export interface CarBooking {
  id: number;
  user_id: number;
  car_id: number;
  numbers: number;
  bookingStatus: string;
  created_at: string;
  updated_at: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  image?: string;
}