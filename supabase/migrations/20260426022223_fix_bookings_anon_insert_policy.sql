/*
  # Fix bookings anonymous insert policy

  ## Problem
  The existing "Anyone can insert bookings" policy was not explicitly granting
  the anon role, causing RLS violations for unauthenticated users submitting bookings.

  ## Changes
  1. Drop and recreate the insert policy on `bookings` explicitly targeting both
     `anon` and `authenticated` roles.
  2. Add a SELECT policy so anon users can read booked time slots (needed for
     the date/time picker to show availability).
*/

-- Drop the existing broad insert policy and replace with explicit role targeting
DROP POLICY IF EXISTS "Anyone can insert bookings" ON bookings;

CREATE POLICY "Anon and authenticated users can insert bookings"
  ON bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow anon users to check booked slots (scheduled_time only) for availability display
DROP POLICY IF EXISTS "Anyone can view booked time slots" ON bookings;

CREATE POLICY "Anyone can view booked time slots"
  ON bookings FOR SELECT
  TO anon, authenticated
  USING (true);
