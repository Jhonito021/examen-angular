import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { API_ENDPOINTS } from '../config/api-endpoints';

const SESSION_STORAGE_KEY = 'textile.auth.credentials';

describe('AuthService', () => {
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  });

  it('restores a validated session after the service is recreated', () => {
    sessionStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({ username: 'admin', password: 'secret' }),
    );

    const auth = TestBed.inject(AuthService);

    expect(auth.isAuthenticated()).toBeTrue();
    expect(auth.username()).toBe('admin');
    expect(auth.authorizationHeader()).toBe('Basic YWRtaW46c2VjcmV0');
  });

  it('stores credentials only after successful login and clears them on logout', () => {
    const auth = TestBed.inject(AuthService);

    auth.login('admin', 'secret').subscribe();
    httpTesting.expectOne(API_ENDPOINTS.statistics).flush({ metrics: {}, groups: {} });

    expect(sessionStorage.getItem(SESSION_STORAGE_KEY)).toBe(
      JSON.stringify({ username: 'admin', password: 'secret' }),
    );

    auth.logout();

    expect(auth.isAuthenticated()).toBeFalse();
    expect(sessionStorage.getItem(SESSION_STORAGE_KEY)).toBeNull();
  });
});
