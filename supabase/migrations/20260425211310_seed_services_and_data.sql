/*
  # Seed Services, FAQ Items, and Reviews

  Inserts all initial data for Ozark Pro Home Inspections:
  - 10 inspection services across categories
  - 10 FAQ items with categories
  - 6 verified, approved customer reviews
*/

-- SEED SERVICES
INSERT INTO services (name, slug, description, price, duration_minutes, category, turnaround_time, is_featured, included) VALUES
(
  'Buyer''s Home Inspection',
  'buyers-home-inspection',
  'Full property inspection for buyers before closing. Built to help you understand the real condition of the home before signing.',
  425, 180, 'Residential', 'Same-day report', true,
  ARRAY[
    'Roof, attic, foundation, crawlspace',
    'Electrical, plumbing, HVAC',
    'Interior and exterior systems',
    'Thermal imaging scan',
    'Digital photo report',
    '200-point checklist',
    'Repair-priority summary'
  ]
),
(
  'Seller''s Pre-Listing Inspection',
  'sellers-pre-listing-inspection',
  'Identify issues before listing your property so you can reduce surprises, delays, and renegotiations.',
  399, 150, 'Residential', 'Same-day report', true,
  ARRAY[
    'Full home condition review',
    'Repair-priority summary',
    'Listing preparation guidance',
    'Digital report with photos',
    'Safety concerns',
    'Major visible defects'
  ]
),
(
  'New Construction Inspection',
  'new-construction-inspection',
  'Inspection for newly built homes before final walkthrough, because new does not always mean right.',
  450, 180, 'Residential', 'Same-day report', true,
  ARRAY[
    'Structural review',
    'Electrical and plumbing review',
    'HVAC system check',
    'Builder punch-list report',
    'Roof and attic check',
    'Interior finish review'
  ]
),
(
  'Radon Testing',
  'radon-testing',
  'Professional radon testing for Missouri homes using reliable monitoring and clear results.',
  175, 60, 'Environmental', '48-hour results', false,
  ARRAY[
    'Radon monitor placement',
    'Radon level report',
    'EPA action-level guidance',
    'Follow-up recommendations'
  ]
),
(
  'Mold Inspection',
  'mold-inspection',
  'Visual mold assessment and moisture investigation for suspicious stains, odors, leaks, or damp areas.',
  225, 90, 'Environmental', '24-hour summary', false,
  ARRAY[
    'Moisture meter readings',
    'Visual mold indicators',
    'Leak-risk areas',
    'Humidity and moisture concerns',
    'Recommendations for next steps'
  ]
),
(
  '4-Point Inspection',
  'four-point-inspection',
  'Focused inspection of roof, electrical, plumbing, and HVAC systems for insurance or property review needs.',
  199, 75, 'Insurance', 'Same-day report', false,
  ARRAY[
    'Roof condition',
    'Electrical panel and wiring',
    'Plumbing system',
    'HVAC condition',
    'Insurance-focused summary'
  ]
),
(
  'Wind Mitigation Inspection',
  'wind-mitigation-inspection',
  'Insurance-focused inspection for wind-resistance features and roof attachment documentation.',
  175, 60, 'Insurance', 'Same-day report', false,
  ARRAY[
    'Roof attachment review',
    'Opening protection check',
    'Wind-resistant feature documentation',
    'Insurance-ready report'
  ]
),
(
  'Annual Home Maintenance Inspection',
  'annual-home-maintenance-inspection',
  'A yearly checkup to catch home issues before they become expensive problems.',
  299, 120, 'Maintenance', 'Same-day report', false,
  ARRAY[
    'Maintenance priority list',
    'Safety concerns',
    'Moisture and roof-risk review',
    'Seasonal recommendations',
    'Photos and repair notes'
  ]
),
(
  'Re-Inspection',
  're-inspection',
  'Follow-up inspection after seller repairs or contractor work to verify completed items.',
  150, 60, 'Residential', 'Same-day report', false,
  ARRAY[
    'Repair verification',
    'Photo documentation',
    'Updated notes',
    'Clear pass/follow-up recommendations'
  ]
),
(
  'Commercial Property Walkthrough',
  'commercial-property-walkthrough',
  'Practical visual walkthrough for small commercial buildings and investor properties.',
  650, 240, 'Commercial', '24-hour report', false,
  ARRAY[
    'Roof and exterior review',
    'Interior systems review',
    'Electrical and plumbing overview',
    'HVAC overview',
    'Safety observations',
    'Photo report'
  ]
)
ON CONFLICT (slug) DO NOTHING;

-- SEED FAQ ITEMS
INSERT INTO faq_items (question, answer, category, sort_order) VALUES
(
  'What happens during a home inspection?',
  'We inspect the major visible and accessible systems of the home, including roof, attic, foundation, electrical, plumbing, HVAC, interior, exterior, and safety items. You receive a clear digital report with photos and practical recommendations.',
  'general', 1
),
(
  'How long does an inspection take?',
  'Most standard home inspections take 2 to 3 hours depending on property size, age, and condition. Larger, older, or more complex homes may take longer.',
  'scheduling', 2
),
(
  'When will I receive my report?',
  'Most reports are delivered the same day. Environmental services like radon testing may require additional testing time.',
  'reports', 3
),
(
  'Do you serve Springfield and Branson?',
  'Yes. We serve Springfield, Branson, Nixa, Ozark, Republic, Hollister, Battlefield, Willard, Rogersville, Bolivar, Kimberling City, Table Rock Lake, and surrounding Ozarks communities.',
  'service_area', 4
),
(
  'Is thermal imaging included?',
  'Yes. Thermal imaging is included with standard buyer and seller inspections when conditions allow useful readings.',
  'services', 5
),
(
  'What is not included in a standard inspection?',
  'Standard inspections do not include invasive testing, code compliance certification, hidden defects inside walls, septic inspections, sewer scopes, pest inspections, or specialist evaluations unless specifically added as a separate service.',
  'services', 6
),
(
  'Can I attend the inspection?',
  'Yes. Customers are encouraged to attend the final walkthrough so findings can be explained clearly on site.',
  'scheduling', 7
),
(
  'Are you licensed and insured?',
  'Yes. Ozark Pro Home Inspections is licensed and insured. We hold InterNACHI certification and operate to ASHI inspection standards.',
  'credentials', 8
),
(
  'Do you inspect crawlspaces?',
  'Yes, accessible crawlspaces are inspected. Unsafe, blocked, flooded, or inaccessible crawlspaces may be limited for safety.',
  'services', 9
),
(
  'Do you offer weekend appointments?',
  'Weekend appointments may be available depending on schedule. The booking form will show available time slots for your selected date.',
  'scheduling', 10
)
ON CONFLICT DO NOTHING;

-- SEED REVIEWS
INSERT INTO reviews (customer_name, rating, service_type, review_text, is_verified, is_approved) VALUES
(
  'Mark T.', 5, 'Buyer''s Home Inspection',
  'Thorough, practical, and easy to understand. The report helped us negotiate repairs before closing.',
  true, true
),
(
  'Amanda R.', 5, 'Seller''s Pre-Listing Inspection',
  'Helped us fix problems before listing. No fluff, just clear priorities and photos.',
  true, true
),
(
  'James K.', 5, 'Radon Testing',
  'Fast scheduling and clear results. Exactly what we needed.',
  true, true
),
(
  'Carla M.', 4, 'Annual Home Maintenance Inspection',
  'Very detailed and worth it. Found two issues we would have missed.',
  true, true
),
(
  'Dustin P.', 5, 'New Construction Inspection',
  'Found several builder punch-list items we would not have noticed. Worth every dollar.',
  true, true
),
(
  'Heather L.', 5, '4-Point Inspection',
  'Quick, professional, and the report was accepted by insurance without any back and forth.',
  true, true
);
