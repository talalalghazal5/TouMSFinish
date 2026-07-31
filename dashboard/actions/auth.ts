"use server";

export async function loginAction() {
  const res = await fetch("/api/login", {
    method: "POST",
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Login failed");
  return res.json();
}