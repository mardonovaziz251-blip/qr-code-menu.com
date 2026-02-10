import { NextRequest, NextResponse } from "next/server";

// Mock user storage (would come from database in production)
let users: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password required" },
        { status: 400 }
      );
    }

    // Find user (in production, use a real database)
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Generate token (in production, use JWT)
    const token = Buffer.from(JSON.stringify({ id: user.id })).toString("base64");

    return NextResponse.json(
      {
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
        },
        token,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("[v0] Login error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
