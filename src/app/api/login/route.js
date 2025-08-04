import { NextResponse } from 'next/server'; // for handling responses
import { cookies } from 'next/headers';  // storage for cookies

export async function POST(request) {   // Handle POST request for login
  const { email, password } = await request.json(); // Extract email and password from request body

  if (email === 'yuvaraj@gmail.com' && password === '12345') {  // Simple validation for demo purposes
    const token = 'demo-jwt-token';

    cookies().set('token', token, {
      httpOnly: true, // Prevent JavaScript access to the cookie
      maxAge: 60 * 60, // 1 hour
      path: '/',  // Cookie path // set to root so it's accessible across the app
    });
 
    return NextResponse.json({ token });
  }

  return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
}
