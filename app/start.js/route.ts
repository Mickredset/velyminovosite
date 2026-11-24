import { NextResponse } from 'next/server';

const data: Record<string, string> = {
  '0': 'Новое Вельяминово СНТ',
};

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const code = formData.get('code')?.toString().trim() ?? '';

    if (!code || !Object.hasOwn(data, code)) {
      return NextResponse.json(
        { error: 'Код не найден', value: null },
        { status: 404 }
      );
    }

    return NextResponse.json({ value: data[code] });
  } catch {
    return NextResponse.json(
      { error: 'JSON error' },
      { status: 400 }
    );
  }
}
