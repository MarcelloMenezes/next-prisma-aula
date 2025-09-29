import { createUser, getUsers } from "@/lib/users";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(getUsers());
}

export async function POST(request: Request) {
  const { name } = await request.json();

  if (!name) {
    return NextResponse.json(
      { error: "Digite um nome válido" },
      { status: 400 }
    );
  }
  const newUser = createUser(name);

  return NextResponse.json(newUser, { status: 201 });
}
