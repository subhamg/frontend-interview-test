import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const users = await fetch("http://localhost:3000/data.json");
  const data = await users.json();
  return NextResponse.json(data);
}
