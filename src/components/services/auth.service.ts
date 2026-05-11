// src/services/auth.service.ts
import { apiClient } from './api-client';

export interface LoginRequest {
  username: string;   // ایمیل کاربر
  password: string;
}

export interface LoginResponse {
  token: string;      // JWT توکن
}

// تابع لاگین با روش DirectLogin
export async function login(credentials: LoginRequest): Promise<string> {
  const consumerKey = process.env.NEXT_PUBLIC_OBP_CONSUMER_KEY;
  if (!consumerKey) throw new Error('Consumer key is missing');

  // OBP endpoint مخصوص DirectLogin
  const body = new URLSearchParams({
    username: credentials.username,
    password: credentials.password,
    consumer_key: consumerKey,
  });

  const response = await fetch('https://apisandbox.openbankproject.com/my/logins/direct/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Login failed');
  }

  const data = await response.json();
  // پاسخ معمولاً به شکل { token: "eyJhbGciOi..." } است
  return data.token;
}