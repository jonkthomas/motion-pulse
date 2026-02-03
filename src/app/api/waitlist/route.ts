import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company } = body;

    // Validate required fields
    if (!name || !email || !company) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 },
      );
    }

    // In a real application, you would:
    // 1. Store the data in a database
    // 2. Send to an email marketing service (ConvertKit, Mailchimp, etc.)
    // 3. Send a confirmation email
    // 4. Trigger any automation workflows

    // For now, we'll just log the submission and return success
    console.log("New waitlist submission:", { name, email, company });

    // Simulate a slight delay for realistic feel
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        success: true,
        message: "Successfully added to waitlist",
        data: { name, email, company },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Waitlist API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
