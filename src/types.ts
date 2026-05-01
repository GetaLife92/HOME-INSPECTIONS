export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  duration_minutes: number;
  category: string;
  turnaround_time: string;
  included: string[];
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  confirmation_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  property_street: string;
  property_city: string;
  property_zip: string;
  property_square_feet?: number;
  property_age?: number;
  property_type?: string;
  selected_services: Service[];
  scheduled_date: string;
  scheduled_time: string;
  total_price: number;
  payment_status: string;
  booking_status: string;
  stripe_payment_intent_id?: string;
  user_id?: string;
  created_at: string;
}

export interface Review {
  id: string;
  customer_name: string;
  rating: number;
  review_text: string;
  service_type: string;
  confirmation_number?: string;
  is_verified: boolean;
  is_approved: boolean;
  created_at: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface UnavailableSlot {
  id: string;
  blocked_date: string;
  blocked_time?: string;
  reason?: string;
  is_full_day: boolean;
}

export interface BookingFormData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  property_street: string;
  property_city: string;
  property_zip: string;
  property_square_feet: string;
  property_age: string;
  property_type: string;
  scheduled_date: string;
  scheduled_time: string;
}
