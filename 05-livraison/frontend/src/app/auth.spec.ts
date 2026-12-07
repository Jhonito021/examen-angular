import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth';

const AUTH_STORAGE_KEY = 'livraison.auth.credentials';

describe('AuthService', () => {
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  });

  it('restores authentication after the service is recreated', () => {
    sessionStorage.setItem(AUTH_STORAGE_KEY, 'YWRtaW46c2VjcmV0');

    const auth = TestBed.inject(AuthService);

    expect(auth.isAuthenticated()).toBeTrue();
    expect(auth.username()).toBe('admin');
    expect(auth.authorizationHeader()).toBe('Basic YWRtaW46c2VjcmV0');
  });

  it('persists credentials only after successful login and clears them on logout', () => {
    const auth = TestBed.inject(AuthService);

    auth.login('admin', 'secret').subscribe();
    httpTesting.expectOne('/api/statistics').flush({});

    expect(sessionStorage.getItem(AUTH_STORAGE_KEY)).toBe('YWRtaW46c2VjcmV0');

    auth.logout();

    expect(auth.isAuthenticated()).toBeFalse();
    expect(sessionStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
  });

  it('does not persist credentials when login fails', () => {
    const auth = TestBed.inject(AuthService);

    auth.login('admin', 'wrong').subscribe();
    httpTesting.expectOne('/api/statistics').flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(auth.isAuthenticated()).toBeFalse();
    expect(sessionStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
  });
});