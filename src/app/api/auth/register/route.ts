import { NextResponse } from "next/server";
import { createUser } from "@/lib/user-store";

interface RegisterPayload {
  name?: unknown;
  email?: unknown;
  password?: unknown;
  role?: unknown;
  timezone?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: RegisterPayload;
  try {
    body = (await request.json()) as RegisterPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const role = typeof body.role === "string" ? body.role.trim() : undefined;
  const timezone =
    typeof body.timezone === "string" ? body.timezone.trim() : undefined;

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json(
      { error: "Full name must be between 2 and 80 characters." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid work email address." },
      { status: 400 }
    );
  }

  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return NextResponse.json(
      {
        error:
          "Password must be at least 8 characters and include at least one letter and one number.",
      },
      { status: 400 }
    );
  }

  try {
    const user = await createUser({ name, email, password, role, timezone });
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_EXISTS") {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Unable to create account. Please try again." },
      { status: 500 }
    );
  }
}
