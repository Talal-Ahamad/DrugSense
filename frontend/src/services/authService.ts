import { apiRequest } from "./api";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  institution?: string;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  institution: string | null;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

interface ErrorResponse {
  detail?: string;
}


export async function registerUser(
  data: RegisterData
): Promise<UserResponse> {
  const response = await apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error: ErrorResponse = await response.json();

    throw new Error(
      error.detail ||
        "Unable to create account. Please try again."
    );
  }

  const user: UserResponse = await response.json();

  return user;
}


export async function loginUser(
  data: LoginData
): Promise<TokenResponse> {
  const response = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error: ErrorResponse = await response.json();

    throw new Error(
      error.detail ||
        "Unable to log in. Please try again."
    );
  }

  const token: TokenResponse = await response.json();

  return token;
}


export async function getCurrentUser(): Promise<UserResponse> {
  const response = await apiRequest("/auth/me", {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Authentication failed.");
  }

  const user: UserResponse = await response.json();

  return user;
}


export async function logoutUser(): Promise<void> {
  const response = await apiRequest("/auth/logout", {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Unable to log out.");
  }
}


export async function verifyEmail(
  token: string
): Promise<TokenResponse> {
  const response = await apiRequest("/auth/verify-email", {
    method: "POST",
    body: JSON.stringify({
      token,
    }),
  });

  if (!response.ok) {
    const error: ErrorResponse = await response.json();

    throw new Error(
      error.detail || "Email verification failed."
    );
  }

  const tokenResponse: TokenResponse =
    await response.json();

  return tokenResponse;
}


export async function forgotPassword(
  email: string
): Promise<string> {
  const response = await apiRequest("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({
      email,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail ||
        "Unable to process password reset request."
    );
  }

  return data.message;
}


export async function resetPassword(
  token: string,
  newPassword: string
): Promise<string> {
  const response = await apiRequest("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({
      token,
      new_password: newPassword,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Unable to reset password."
    );
  }

  return data.message;
}