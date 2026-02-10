import { NextRequest, NextResponse } from "next/server";

// In-memory user storage (for demo - use a real database in production)
let users: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, password } = await request.json();

    // Validate inputs
    if (!name || !email || !phone || !password) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return NextResponse.json(
        { message: "Email already registered" },
        { status: 409 }
      );
    }

    // Create new user (in production, hash password and use a database)
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      password, // In production, this should be hashed!
      createdAt: new Date(),
    };

    users.push(newUser);

    // Generate token (in production, use JWT)
    const token = Buffer.from(JSON.stringify({ id: newUser.id })).toString("base64");

    return NextResponse.json(
      {
        message: "Registration successful",
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
        },
        token,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log("[v0] Registration error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
