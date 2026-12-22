import { NextResponse } from "next/server";
import { Resend } from "resend";

const allowedProjectTypes = [
  "Web Development",
  "Web Applications",
  "Mobile Applications",
  "UI / UX Design",
  "Graphic Design",
  "Motion Graphics",
  "Other",
];

export async function POST(request: Request) {
  try {
    // Parse request body
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";

    const email = typeof body.email === "string" ? body.email.trim() : "";

    const projectType =
      typeof body.projectType === "string" ? body.projectType : "";

    const message = typeof body.message === "string" ? body.message.trim() : "";

    // Validate required fields
    if (!name || !email || !projectType || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 },
      );
    }

    // Validate name
    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid name." },
        { status: 400 },
      );
    }

    // Validate email
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    // Validate project type
    if (!allowedProjectTypes.includes(projectType)) {
      return NextResponse.json(
        { error: "Please select a valid project type." },
        { status: 400 },
      );
    }

    // Validate message
    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        {
          error: "Your message must be between 10 and 5000 characters.",
        },
        { status: 400 },
      );
    }

    // Check environment variables
    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;

    if (!apiKey || !contactEmail) {
      console.error("Missing Resend environment variables.");

      return NextResponse.json(
        { error: "Email service is not configured yet." },
        { status: 500 },
      );
    }

    // Initialize Resend
    const resend = new Resend(apiKey);

    // Send enquiry email


    const { data, error } = await resend.emails.send({
      from: "Studio Website <onboarding@resend.dev>",
      to: [contactEmail],
      replyTo: email,
      subject: `New ${projectType} enquiry from ${name}`,
      text: `
NEW PROJECT ENQUIRY

Name: ${name}
Email: ${email}
Project Type: ${projectType}

Message:
${message}
  `,
    });

    // Handle Resend errors
    if (error) {
      console.error("Resend error details:", {
        name: error.name,
        message: error.message,
        statusCode: error.statusCode,
      });

      return NextResponse.json(
        { error: "Unable to send your enquiry right now." },
        { status: 500 },
      );
    }

    // Successful response
    console.log("Email sent successfully:", data?.id);

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry was sent successfully.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
