import { API_BASE_URL } from '../api';


type LoginResponse = {
  authenticated: boolean;
};

function isLoginResponse(value: unknown): value is LoginResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'authenticated' in value &&
    typeof value.authenticated === 'boolean'
  );
}

export default class AuthentificationService {
  static isAuthenticated = false;

  static async login(username: string, password: string): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (response.status === 401) {
      this.isAuthenticated = false;
      return false;
    }

    if (!response.ok) {
      throw new Error(`Erreur de l'API d'authentification (${response.status}).`);
    }

    const result: unknown = await response.json();
    if (!isLoginResponse(result)) {
      throw new Error("La réponse de l'API d'authentification est invalide.");
    }

    this.isAuthenticated = result.authenticated;
    return result.authenticated;
  }
}