import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    { message: 'Pendiente de implementación' },
    { status: 501 }
  );
}
