import { deleteUser, getUserById, updateUser } from "@/lib/users";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const user = getUserById(Number(params.id));

  if (!user) {
    return NextResponse.json(
      { error: "Usuário não encontrado" },
      { status: 404 }
    );
  }

  return NextResponse.json(user);
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  const body = await req.json();
  if (!body.name) {
    return NextResponse.json(
      { error: "Digite um nome válido" },
      { status: 400 }
    );
  }

  const UserUpdate = updateUser(id, body.name);

  if (!UserUpdate) {
    return NextResponse.json(
      { error: "Usuário não encontrado" },
      { status: 404 }
    );
  }

  return NextResponse.json(UserUpdate);
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  const user = getUserById(id);

  if (!user) {
    return NextResponse.json(
      { error: "Usuário não foi encontrado" },
      { status: 404 }
    );
  }

  deleteUser(id);
  return NextResponse.json({ message: "Usuário deletado com sucesso!" });
}
