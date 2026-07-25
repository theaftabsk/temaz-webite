import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, company, email, whatsapp, objectives } = body;

    if (!name || !email || !whatsapp) {
      return NextResponse.json(
        { error: "Missing required contact details (Name, Email, WhatsApp)" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY || "re_AHYUR1gr_5MmAfhTXy9kNrvcBaW8jvUTz";
    // Send to both admin recipient emails
    const internalTeamEmails = ["mansip2023@gmail.com", "aftabsk0005@gmail.com"];

    // 1. Internal Notification Email to TEAMZ Admin (Both team emails)
    const adminEmailPromise = fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "TEAMZ Growth <growth@teamz.in>",
        to: internalTeamEmails,
        subject: `🚨 New Strategy Consultation: ${name} (${company || "Individual"})`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; background-color: #ffffff;">
            <h2 style="color: #0f172a; margin-top: 0; font-size: 22px;">New Strategy Call Lead Received</h2>
            <p style="color: #475569; font-size: 14px;">A new lead has requested a growth diagnostic session from the Contact page.</p>
            <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 20px 0;" />
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold; width: 140px;">Client Name:</td>
                <td style="padding: 8px 0; color: #0f172a; font-weight: bold;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Company:</td>
                <td style="padding: 8px 0; color: #0f172a;">${company || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Business Email:</td>
                <td style="padding: 8px 0; color: #2563eb; font-weight: bold;">
                  <a href="mailto:${email}">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">WhatsApp / Phone:</td>
                <td style="padding: 8px 0; color: #16a34a; font-weight: bold;">
                  <a href="https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}">${whatsapp}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold; vertical-align: top;">Growth Objectives:</td>
                <td style="padding: 8px 0; color: #0f172a;">${objectives || "Not specified"}</td>
              </tr>
            </table>
          </div>
        `,
      }),
    });

    // 2. High-Converting Instant Auto-Reply Email to CLIENT
    const clientAutoReplyPromise = fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "TEAMZ Growth Hub <growth@teamz.in>",
        to: [email],
        subject: `⚡ Strategy Diagnostic Confirmed for ${company || name} | TEAMZ`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; background-color: #ffffff; color: #0f172a;">
            <div style="text-align: center; margin-bottom: 24px;">
              <span style="font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">TEAM<span style="color: #2563eb;">Z</span></span>
            </div>
            
            <h2 style="color: #0f172a; margin-top: 0; font-size: 22px; font-weight: 700;">Diagnostic Request Confirmed!</h2>
            <p style="color: #334155; font-size: 15px; line-height: 1.6;">Dear <strong>${name}</strong>,</p>
            <p style="color: #334155; font-size: 15px; line-height: 1.6;">
              Thank you for reaching out to <strong>TEAMZ</strong>. Our performance engineering team has received your consultation request for <strong>${company || "your business"}</strong>.
            </p>
            <p style="color: #334155; font-size: 15px; line-height: 1.6;">
              We are currently conducting a preliminary evaluation of your digital presence and sales funnel architecture.
            </p>

            <div style="background-color: #f8fafc; border-left: 4px solid #2563eb; border-radius: 8px; padding: 20px; margin: 28px 0;">
              <h4 style="margin: 0 0 8px 0; color: #0f172a; font-size: 16px;">⚡ Fast-Track Your Strategy Call:</h4>
              <p style="margin: 0 0 16px 0; color: #475569; font-size: 14px;">
                Want to speak directly with our senior growth lead right now instead of waiting? Click below to start an instant WhatsApp conversation:
              </p>
              <a href="https://wa.me/919811352666?text=Hi%20TEAMZ%2C%20I%20just%20submitted%20a%20strategy%20request%20for%20${encodeURIComponent(company || name)}" style="display: inline-block; background-color: #16a34a; color: #ffffff; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 9999px; font-size: 14px;">
                💬 Chat Directly on WhatsApp
              </a>
            </div>

            <p style="color: #64748b; font-size: 14px; line-height: 1.6;">
              Alternatively, our team will reach back out to you at <strong>${email}</strong> or <strong>${whatsapp}</strong> within 1-2 business hours.
            </p>

            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 32px 0 20px 0;" />
            <p style="font-size: 12px; color: #94a3b8; text-align: center; margin: 0;">
              TEAMZ Growth Agency • We Engineer Sustainable Business Growth
            </p>
          </div>
        `,
      }),
    });

    await Promise.all([adminEmailPromise, clientAutoReplyPromise]);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("API /api/contact error:", error);
    return NextResponse.json({ error: error.message || "Failed to process lead" }, { status: 500 });
  }
}
