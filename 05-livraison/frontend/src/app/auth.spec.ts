import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth';

const AUTH_STORAGE_KEY = 'livraison.auth.credentials';

describe('AuthService', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    sessionStorage.clear();
  });

  it('restores authentication from the current browser session', () => {
    sessionStorage.setItem(AUTH_STORAGE_KEY, btoa('admin:Admin123!'));

    const auth = TestBed.inject(AuthService);

    expect(auth.isAuthenticated()).toBeTrue();
    expect(auth.username()).toBe('admin');
    expect(auth.authorizationHeader()).toBe(`Basic ${btoa('admin:Admin123!')}`);
  });

  it('persists credentials after successful login and clears them on logout', () => {
    const auth = TestBed.inject(AuthService);

    auth.login('admin', 'Admin123!').subscribe();
    http.expectOne('/api/statistics').flush({});

    expect(sessionStorage.getItem(AUTH_STORAGE_KEY)).toBe(btoa('admin:Admin123!'));

    auth.logout();

    expect(auth.isAuthenticated()).toBeFalse();
    expect(sessionStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
  });
});
