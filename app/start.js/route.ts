import { NextResponse } from 'next/server';

const data: Record<string, string> = {
  "0": "Новое Вельяминово СНТ"
};

export async function POST(request: Request) {
  const formData = await request.formData();
  const code = formData.get('code')?.toString() || '';

  const value = (data as Record<string, string>)[code];

  return NextResponse.json({ value }, { status: 200 });
}
