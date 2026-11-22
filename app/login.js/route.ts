import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const formData = await request.formData();
  const username = formData.get('username');
  const password = formData.get('password');
  return NextResponse.json(
    { 
      message: 'Голосование не началось',
      user: username 
    }, 
    { status: 200 }
  );
}
