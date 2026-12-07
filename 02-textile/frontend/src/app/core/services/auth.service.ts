import { computed, Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { API_ENDPOINTS } from '../config/api-endpoints';
import { AnalyticsResponse } from '../models/common.models';

interface Credentials {
  username: string;
  password: string;
}

const SESSION_STORAGE_KEY = 'textile.auth.credentials';

const USER_ROLES: Record<string, string> = {
  admin: 'ADMIN',
  manager: 'MANAGER',
  operator: 'OPERATOR',
  user: 'USER',
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly credentials = signal<Credentials | null>(null);
  readonly isAuthenticated = computed(() => this.credentials() !== null);
  readonly username = computed(() => this.credentials()?.username ?? '');
  readonly role = computed(() => USER_ROLES[this.username().toLowerCase()] ?? '');

  constructor(private readonly http: HttpClient) {
    this.credentials.set(this.restoreCredentials());
  }

  login(username: string, password: string): Observable<void> {
    const authorization = this.toBasicAuthorization({ username, password });
    const headers = new HttpHeaders({ Authorization: authorization });
    return this.http
      .get<AnalyticsResponse>(API_ENDPOINTS.statistics, { headers })
      .pipe(
        tap(() => {
          const credentials = { username, password };
          sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(credentials));
          this.credentials.set(credentials);
        }),
        map(() => undefined),
      );
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    this.credentials.set(null);
  }

  authorizationHeader(): string | null {
    const current = this.credentials();
    return current ? this.toBasicAuthorization(current) : null;
  }

  hasAnyRole(requiredRoles: readonly string[]): boolean {
    return requiredRoles.includes(this.role());
  }

  private restoreCredentials(): Credentials | null {
    const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (stored === null) return null;

    let parsed: unknown;
    try {
      parsed = JSON.parse(stored);
    } catch (error: unknown) {
      if (!(error instanceof SyntaxError)) throw error;
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }

    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !('username' in parsed) ||
      !('password' in parsed) ||
      typeof parsed.username !== 'string' ||
      typeof parsed.password !== 'string' ||
      !parsed.username ||
      !parsed.password
    ) {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }

    return { username: parsed.username, password: parsed.password };
  }

  private toBasicAuthorization(credentials: Credentials): string {
    const bytes = new TextEncoder().encode(`${credentials.username}:${credentials.password}`);
    const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
    return `Basic ${btoa(binary)}`;
  }
}
