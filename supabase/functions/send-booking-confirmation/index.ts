import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface BookingEmailPayload {
  confirmationNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  scheduledDate: string;
  scheduledTime: string;
  propertyAddress: string;
  services: Array<{ name: string; price: number }>;
  totalPrice: number;
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

function formatTime(timeStr: string): string {
  const [h, m] = timeStr.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

function buildCustomerHtml(payload: BookingEmailPayload): string {
  const serviceRows = payload.services
    .map((s) => `<tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#374151;">${s.name}</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;text-align:right;font-weight:600;color:#1e3a5f;">$${s.price.toLocaleString()}</td></tr>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Booking Confirmation</title></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
        <!-- Header -->
        <tr><td style="background:#1e3a5f;padding:32px 40px;text-align:center;">
          <div style="display:inline-block;background:#ea580c;border-radius:8px;padding:10px 14px;margin-bottom:12px;">
            <span style="color:white;font-size:20px;">&#x2302;</span>
          </div>
          <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:800;letter-spacing:0.5px;">OZARK PRO HOME INSPECTIONS</h1>
          <p style="margin:6px 0 0;color:#93c5fd;font-size:13px;">Springfield &amp; Branson, Missouri</p>
        </td></tr>

        <!-- Success Banner -->
        <tr><td style="background:#d1fae5;padding:20px 40px;text-align:center;border-bottom:2px solid #a7f3d0;">
          <p style="margin:0;color:#065f46;font-size:18px;font-weight:800;">&#x2713; Booking Confirmed!</p>
          <p style="margin:4px 0 0;color:#047857;font-size:14px;">We'll see you on ${formatDate(payload.scheduledDate)}</p>
        </td></tr>

        <!-- Body -->
        <tr><td style="padding:32px 40px;">
          <p style="margin:0 0 24px;color:#374151;font-size:15px;">Hi ${payload.customerName},</p>
          <p style="margin:0 0 24px;color:#374151;font-size:15px;line-height:1.6;">Your home inspection has been confirmed. Please find your booking details below. If you need to make any changes, don't hesitate to reach out.</p>

          <!-- Confirmation Number -->
          <div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:8px;padding:16px 20px;margin-bottom:24px;text-align:center;">
            <p style="margin:0 0 4px;color:#64748b;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Confirmation Number</p>
            <p style="margin:0;color:#1e3a5f;font-size:22px;font-weight:800;font-family:monospace;letter-spacing:1px;">${payload.confirmationNumber}</p>
          </div>

          <!-- Details Grid -->
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
            <tr>
              <td style="width:50%;padding:0 8px 16px 0;vertical-align:top;">
                <p style="margin:0 0 4px;color:#64748b;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Date &amp; Time</p>
                <p style="margin:0;color:#1e3a5f;font-size:15px;font-weight:600;">${formatDate(payload.scheduledDate)}</p>
                <p style="margin:2px 0 0;color:#374151;font-size:14px;">${formatTime(payload.scheduledTime)}</p>
              </td>
              <td style="width:50%;padding:0 0 16px 8px;vertical-align:top;">
                <p style="margin:0 0 4px;color:#64748b;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Property Address</p>
                <p style="margin:0;color:#1e3a5f;font-size:15px;font-weight:600;">${payload.propertyAddress}</p>
              </td>
            </tr>
            <tr>
              <td style="width:50%;padding:0 8px 0 0;vertical-align:top;">
                <p style="margin:0 0 4px;color:#64748b;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Phone</p>
                <p style="margin:0;color:#374151;font-size:14px;">${payload.customerPhone}</p>
              </td>
            </tr>
          </table>

          <!-- Services -->
          <p style="margin:0 0 12px;color:#64748b;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Services Booked</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:16px;">
            ${serviceRows}
            <tr>
              <td style="padding:12px 0 0;font-weight:800;color:#1e3a5f;font-size:15px;">Total</td>
              <td style="padding:12px 0 0;text-align:right;font-weight:800;color:#ea580c;font-size:18px;">$${payload.totalPrice.toLocaleString()}</td>
            </tr>
          </table>

          <!-- What to Expect -->
          <div style="background:#fff7ed;border-left:4px solid #ea580c;border-radius:4px;padding:16px 20px;margin-top:24px;">
            <p style="margin:0 0 8px;color:#9a3412;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;">What to Expect</p>
            <ul style="margin:0;padding-left:18px;color:#374151;font-size:14px;line-height:1.7;">
              <li>Please ensure the property is accessible at the scheduled time</li>
              <li>Inspection typically takes 2&ndash;4 hours depending on services</li>
              <li>Your digital report will be delivered the same day</li>
              <li>You're welcome to attend and ask questions</li>
            </ul>
          </div>
        </td></tr>

        <!-- Contact -->
        <tr><td style="background:#f8fafc;padding:24px 40px;border-top:1px solid #e2e8f0;">
          <p style="margin:0 0 8px;color:#1e3a5f;font-size:14px;font-weight:700;">Questions? We're here to help.</p>
          <p style="margin:0;color:#374151;font-size:14px;">&#x260E; <a href="tel:4175719030" style="color:#ea580c;text-decoration:none;">(417) 571-9030</a> &nbsp;&bull;&nbsp; &#x2709; <a href="mailto:showmeinspections@outlook.com" style="color:#ea580c;text-decoration:none;">showmeinspections@outlook.com</a></p>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:20px 40px;text-align:center;">
          <p style="margin:0;color:#94a3b8;font-size:12px;">Ozark Pro Home Inspections &bull; Springfield, Missouri &bull; Licensed &amp; Insured &bull; InterNACHI Certified</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function buildOwnerHtml(payload: BookingEmailPayload): string {
  const serviceList = payload.services.map((s) => `${s.name} ($${s.price.toLocaleString()})`).join(", ");
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Booking</title></head>
<body style="font-family:-apple-system,sans-serif;background:#f1f5f9;padding:40px 20px;">
  <table width="600" cellpadding="0" cellspacing="0" style="background:white;border-radius:12px;padding:32px;margin:0 auto;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
    <tr><td>
      <h2 style="color:#1e3a5f;margin:0 0 4px;">&#x1F4CB; New Booking Received</h2>
      <p style="color:#ea580c;font-size:20px;font-weight:800;font-family:monospace;margin:0 0 24px;">${payload.confirmationNumber}</p>
      <table width="100%" cellpadding="8" cellspacing="0">
        <tr style="background:#f8fafc;"><td style="color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;width:140px;">Customer</td><td style="color:#1e3a5f;font-weight:600;">${payload.customerName}</td></tr>
        <tr><td style="color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;">Email</td><td><a href="mailto:${payload.customerEmail}" style="color:#ea580c;">${payload.customerEmail}</a></td></tr>
        <tr style="background:#f8fafc;"><td style="color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;">Phone</td><td><a href="tel:${payload.customerPhone.replace(/\D/g,"")}" style="color:#ea580c;">${payload.customerPhone}</a></td></tr>
        <tr><td style="color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;">Date &amp; Time</td><td style="color:#1e3a5f;font-weight:600;">${formatDate(payload.scheduledDate)} at ${formatTime(payload.scheduledTime)}</td></tr>
        <tr style="background:#f8fafc;"><td style="color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;">Property</td><td>${payload.propertyAddress}</td></tr>
        <tr><td style="color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;">Services</td><td>${serviceList}</td></tr>
        <tr style="background:#fff7ed;"><td style="color:#9a3412;font-size:12px;font-weight:700;text-transform:uppercase;">Total</td><td style="color:#ea580c;font-weight:800;font-size:18px;">$${payload.totalPrice.toLocaleString()}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const payload: BookingEmailPayload = await req.json();
    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (!resendApiKey) {
      return new Response(JSON.stringify({ error: "Email service not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const customerEmail = {
      from: "Ozark Pro Home Inspections <onboarding@resend.dev>",
      to: [payload.customerEmail],
      subject: `Booking Confirmed: ${payload.confirmationNumber} — ${formatDate(payload.scheduledDate)}`,
      html: buildCustomerHtml(payload),
    };

    const ownerEmail = {
      from: "Ozark Pro Bookings <onboarding@resend.dev>",
      to: ["showmeinspections@outlook.com"],
      subject: `New Booking: ${payload.confirmationNumber} — ${payload.customerName}`,
      html: buildOwnerHtml(payload),
    };

    const [customerRes, ownerRes] = await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify(customerEmail),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify(ownerEmail),
      }),
    ]);

    if (!customerRes.ok || !ownerRes.ok) {
      const customerErr = !customerRes.ok ? await customerRes.text() : null;
      const ownerErr = !ownerRes.ok ? await ownerRes.text() : null;
      console.error("Resend errors:", { customerErr, ownerErr });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("send-booking-confirmation error:", err);
    return new Response(JSON.stringify({ error: "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
