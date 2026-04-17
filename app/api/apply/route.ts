import { google } from "googleapis";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

type ApplyPayload = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  course?: string;
};

const DEFAULT_APPS_SCRIPT_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbyoUiyen574RDZlAmXfag2IcsSDA1QS3keO1uqHy0bMnuzvJOjZomrcZf8MwYE-INPu/exec";

const REQUIRED_ENV = [
  "GOOGLE_CLIENT_EMAIL",
  "GOOGLE_PRIVATE_KEY",
  "GOOGLE_SHEET_ID",
  "GOOGLE_SHEET_NAME",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
] as const;

function missingEnvKeys() {
  return REQUIRED_ENV.filter((key) => !process.env[key]);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ApplyPayload;
    const name = body.name?.trim() || "";
    const phone = body.phone?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";
    const course = body.course?.trim() || "Website";

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { ok: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    const appsScriptWebhook =
      process.env.APPS_SCRIPT_WEBHOOK_URL?.trim() ||
      DEFAULT_APPS_SCRIPT_WEBHOOK_URL;
    if (appsScriptWebhook) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      let webhookRes: Response;
      try {
        webhookRes = await fetch(appsScriptWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            email,
            call: email,
            message,
            course,
          }),
          signal: controller.signal,
        });
      } catch (error) {
        clearTimeout(timeout);
        // If webhook is configured but temporarily unavailable, continue to
        // Sheets/SMTP fallback when that server config exists.
        webhookRes = new Response(
          JSON.stringify({
            ok: false,
            message:
              error instanceof Error && error.name === "AbortError"
                ? "Apps Script webhook timed out."
                : "Unable to reach Apps Script webhook.",
          }),
          { status: 502, headers: { "Content-Type": "application/json" } }
        );
      } finally {
        clearTimeout(timeout);
      }

      const webhookText = await webhookRes.text();
      let webhookData: { ok?: boolean; message?: string } = {};
      try {
        webhookData = JSON.parse(webhookText) as {
          ok?: boolean;
          message?: string;
        };
      } catch {
        webhookData = {};
      }

      if (webhookRes.ok && webhookData.ok !== false) {
        return NextResponse.json({ ok: true });
      }
    }

    const missing = missingEnvKeys();
    if (missing.length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: `Missing server config: ${missing.join(", ")}. Set APPS_SCRIPT_WEBHOOK_URL or configure the Google Sheet + SMTP variables.`,
        },
        { status: 500 }
      );
    }

    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_CLIENT_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });
    const submittedAt = new Date().toISOString();

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: `${process.env.GOOGLE_SHEET_NAME}!A:F`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[submittedAt, name, phone, email, message, "Website"]],
      },
    });

    const recipients =
      process.env.NOTIFY_EMAILS ||
      "aditimehra0298@gmail.com,Bdm@sftrainings.org";

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: recipients,
      subject: `New Apply Now Form Submission - ${name}`,
      text: [
        "A new form entry has been received.",
        "",
        `Submitted At: ${submittedAt}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Message: ${message}`,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to process form.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
