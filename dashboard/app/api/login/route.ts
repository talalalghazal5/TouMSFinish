import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const LARAVEL = "";

export async function POST() {
  try {
    const form = new FormData();
    form.append("email", "dohaalarbeed4@gmail.com");
    form.append("password", "20042004");

    const res = await fetch(`http://127.0.0.1:8000/api/login`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: {
        ...form
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Login failed" },
        { status: res.status }
      );
    }

    const data = await res.json();
    const token = data["Token:"] ?? data.token ?? data.access_token ?? "";

    if (!token) {
      return NextResponse.json(
        { error: "No token received" },
        { status: 500 }
      );
    }

    // نحفظ الـ token بـ cookie على السيرفر
    const cookieStore = await cookies();
    cookieStore.set("laravel_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 ساعة
      path: "/",
    });

    return NextResponse.json({ success: true, token });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}