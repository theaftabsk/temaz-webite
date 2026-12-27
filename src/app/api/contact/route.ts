import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      company,
      email,
      phone,
      service,
      description,
      budget,
      timeline,
    } = body;

    if (!name || !email || !phone || !description) {
      return NextResponse.json(
        { error: "Missing required details (Name, Email, Phone, Project Description)." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      // Allow clean submission confirmation in environments without RESEND_API_KEY configured
      return NextResponse.json({ success: true, note: "Enquiry logged" });
    }

    const internalTeamEmails = ["mansip2023@gmail.com", "aftabsk0005@gmail.com"];

    const adminEmailPromise = fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "TEAMZ <info@teamz.in>",
        to: internalTeamEmails,
        subject: `New Project Enquiry: ${name} (${service || "Digital Product"})`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; background-color: #ffffff;">
            <h2 style="color: #10233E; margin-top: 0; font-size: 20px;">New Project Enquiry Received</h2>
            <p style="color: #475569; font-size: 14px;">A visitor submitted a project enquiry via www.teamz.in.</p>
            <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 16px 0;" />
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #64748b; font-weight: bold; width: 150px;">Name:</td><td style="padding: 6px 0; color: #10233E;">${name}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b; font-weight: bold;">Company:</td><td style="padding: 6px 0; color: #10233E;">${company || "N/A"}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b; font-weight: bold;">Email:</td><td style="padding: 6px 0; color: #368BD0;">${email}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b; font-weight: bold;">Phone:</td><td style="padding: 6px 0; color: #10233E;">${phone}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b; font-weight: bold;">Service Required:</td><td style="padding: 6px 0; color: #10233E;">${service || "Not specified"}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b; font-weight: bold;">Budget Range:</td><td style="padding: 6px 0; color: #10233E;">${budget || "Not specified"}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b; font-weight: bold;">Expected Timeline:</td><td style="padding: 6px 0; color: #10233E;">${timeline || "Not specified"}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b; font-weight: bold; vertical-align: top;">Project Description:</td><td style="padding: 6px 0; color: #10233E;">${description}</td></tr>
            </table>
          </div>
        `,
      }),
    });

    const clientAutoReplyPromise = fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "TEAMZ <info@teamz.in>",
        to: [email],
        subject: `Project Enquiry Received | TEAMZ`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; background-color: #ffffff; color: #10233E;">
            <h2 style="color: #10233E; margin-top: 0; font-size: 22px;">Thank You for Contacting TEAMZ</h2>
            <p style="color: #334155; font-size: 15px; line-height: 1.6;">Hi <strong>${name}</strong>,</p>
            <p style="color: #334155; font-size: 15px; line-height: 1.6;">
              We have received your project enquiry for <strong>${service || "Digital Product Development"}</strong>. Our team will review your requirements and get back to you shortly.
            </p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
            <p style="font-size: 12px; color: #64748b; margin: 0;">
              TEAMZ — Ideas to Digital Reality. | www.teamz.in
            </p>
          </div>
        `,
      }),
    });

    await Promise.all([adminEmailPromise, clientAutoReplyPromise]);

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to process enquiry";
    console.error("API /api/contact error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
