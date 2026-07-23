import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      companyName,
      websiteUrl,
      industry,
      bottleneck,
      currentStaff,
      adSpend,
      email,
      phone,
    } = body;

    if (!email || !companyName || !websiteUrl) {
      return NextResponse.json(
        { error: "Missing required audit details" },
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
        from: "TEAMZ Growth Audit <growth@teamz.in>",
        to: internalTeamEmails,
        subject: `⚡ FREE AUDIT REQUEST: ${companyName} (${industry})`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; background-color: #ffffff;">
            <h2 style="color: #4f46e5; margin-top: 0; font-size: 22px;">New Free Growth Audit Submitted</h2>
            <p style="color: #475569; font-size: 14px;">A new organization has submitted parameters for a complete website and lead diagnostic scan.</p>
            <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 20px 0;" />
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold; width: 160px;">Company Name:</td>
                <td style="padding: 8px 0; color: #0f172a; font-weight: bold;">${companyName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Website URL:</td>
                <td style="padding: 8px 0; color: #2563eb; font-weight: bold;">
                  <a href="${websiteUrl}" target="_blank">${websiteUrl}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Industry Domain:</td>
                <td style="padding: 8px 0; color: #0f172a; font-weight: bold;">${industry}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Primary Bottleneck:</td>
                <td style="padding: 8px 0; color: #dc2626; font-weight: bold;">${bottleneck}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Staff Scale:</td>
                <td style="padding: 8px 0; color: #0f172a;">${currentStaff}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: bold;">Monthly Ad Spend:</td>
                <td style="padding: 8px 0; color: #d97706; font-weight: bold;">${adSpend}</td>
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
                  <a href="https://wa.me/${phone.replace(/[^0-9]/g, '')}">${phone}</a>
                </td>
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
        from: "TEAMZ Growth Audit <growth@teamz.in>",
        to: [email],
        subject: `📊 Your Free Digital Audit is Processing for ${companyName} | TEAMZ`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; background-color: #ffffff; color: #0f172a;">
            <div style="text-align: center; margin-bottom: 24px;">
              <span style="font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">TEAM<span style="color: #2563eb;">Z</span></span>
            </div>
            
            <h2 style="color: #0f172a; margin-top: 0; font-size: 22px; font-weight: 700;">Audit Diagnostic Scan Initialized!</h2>
            <p style="color: #334155; font-size: 15px; line-height: 1.6;">Hello,</p>
            <p style="color: #334155; font-size: 15px; line-height: 1.6;">
              Thank you for requesting a Free Growth Audit for <strong>${companyName}</strong> (<strong>${websiteUrl}</strong>).
            </p>
            <p style="color: #334155; font-size: 15px; line-height: 1.6;">
              Our diagnostic engine is analyzing your site's SEO parameters, page loading speeds, lead conversion bottlenecks (<em>${bottleneck}</em>), and competitor positioning.
            </p>

            <div style="background-color: #f8fafc; border-left: 4px solid #16a34a; border-radius: 8px; padding: 20px; margin: 28px 0;">
              <h4 style="margin: 0 0 8px 0; color: #0f172a; font-size: 16px;">⚡ Connect with Lead Growth Engineer on WhatsApp:</h4>
              <p style="margin: 0 0 16px 0; color: #475569; font-size: 14px;">
                Want an immediate 1-on-1 walkthrough of your diagnostic findings? Click below to start a direct chat:
              </p>
              <a href="https://wa.me/15550199?text=Hi%20TEAMZ%2C%20I%20just%20requested%20a%20growth%20audit%20for%20${encodeURIComponent(companyName)}%20(${encodeURIComponent(websiteUrl)})" style="display: inline-block; background-color: #16a34a; color: #ffffff; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 9999px; font-size: 14px;">
                💬 Chat Directly on WhatsApp
              </a>
            </div>

            <p style="color: #64748b; font-size: 14px; line-height: 1.6;">
              Your detailed audit PDF report will also be emailed to <strong>${email}</strong> within 1-2 hours.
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
    console.error("API /api/audit error:", error);
    return NextResponse.json({ error: error.message || "Failed to process audit" }, { status: 500 });
  }
}
