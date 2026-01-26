import { apiClient } from './api';
import type { LoginCredentials, AuthResponse } from '../types/auth';

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  console.log('Logging in with credentials:', credentials);
  const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
   console.log('Logging in with response:', response);

  return response.data;
};