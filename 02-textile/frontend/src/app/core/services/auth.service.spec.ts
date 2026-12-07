import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_ENDPOINTS } from '../config/api-endpoints';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let auth: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    sessionStorage.clear();
  });

  it('restores authentication after the service is recreated', () => {
    auth.login('admin', 'Admin123!').subscribe();
    http.expectOne(API_ENDPOINTS.statistics).flush({});

    const refreshedAuth = new AuthService(TestBed.inject(HttpClient));

    expect(refreshedAuth.isAuthenticated()).toBeTrue();
    expect(refreshedAuth.username()).toBe('admin');
    expect(refreshedAuth.authorizationHeader()).toBe(`Basic ${btoa('admin:Admin123!')}`);
  });

  it('clears persisted authentication on logout', () => {
    auth.login('admin', 'Admin123!').subscribe();
    http.expectOne(API_ENDPOINTS.statistics).flush({});

    auth.logout();

    expect(auth.isAuthenticated()).toBeFalse();
    expect(new AuthService(TestBed.inject(HttpClient)).isAuthenticated()).toBeFalse();
  });
});