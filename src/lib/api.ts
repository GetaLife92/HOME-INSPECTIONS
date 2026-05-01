import { supabase } from './supabase';
import type { Service, Review, FaqItem, UnavailableSlot } from '../types';

export async function fetchServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchApprovedReviews(): Promise<Review[]> {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('is_approved', true)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchFaqItems(): Promise<FaqItem[]> {
  const { data, error } = await supabase
    .from('faq_items')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function checkUnavailableSlots(date: string): Promise<UnavailableSlot[]> {
  const { data, error } = await supabase
    .from('unavailable_slots')
    .select('*')
    .eq('blocked_date', date);
  if (error) throw error;
  return data ?? [];
}

export async function fetchBookedSlots(date: string): Promise<string[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('scheduled_time')
    .eq('scheduled_date', date)
    .neq('booking_status', 'cancelled');
  if (error) throw error;
  return (data ?? []).map((b) => b.scheduled_time);
}

export function generateConfirmationNumber(): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `OZK-${dateStr}-${rand}`;
}

export interface CreateBookingPayload {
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
}

export async function createBooking(payload: CreateBookingPayload) {
  const { data, error } = await supabase
    .from('bookings')
    .insert([payload])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function sendBookingConfirmationEmail(params: {
  confirmationNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  scheduledDate: string;
  scheduledTime: string;
  propertyAddress: string;
  services: Array<{ name: string; price: number }>;
  totalPrice: number;
}) {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
  try {
    await fetch(`${supabaseUrl}/functions/v1/send-booking-confirmation`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseAnonKey}`,
      },
      body: JSON.stringify(params),
    });
  } catch {
    // Non-fatal — booking was saved; email failure should not block the user
  }
}

export interface SubmitReviewPayload {
  customer_name: string;
  rating: number;
  review_text: string;
  service_type: string;
  confirmation_number?: string;
}

export async function submitReview(payload: SubmitReviewPayload) {
  let isVerified = false;

  if (payload.confirmation_number) {
    const { data } = await supabase
      .from('bookings')
      .select('id')
      .eq('confirmation_number', payload.confirmation_number.trim())
      .maybeSingle();
    if (data) isVerified = true;
  }

  const { error } = await supabase.from('reviews').insert([
    {
      ...payload,
      is_verified: isVerified,
      is_approved: false,
    },
  ]);
  if (error) throw error;
}
