import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { UserService } from '../../core/service/user.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [provideHttpClient(), provideRouter([])]
    })
      .compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // FU11 : formulaire rempli, connexion puis redirection vers la liste
  it('should log in and go to the students page', () => {
    // GIVEN
    const userService = TestBed.inject(UserService);
    const router = TestBed.inject(Router);
    const loginSpy = jest.spyOn(userService, 'login').mockReturnValue(of('fake-token'));
    const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
    component.loginForm.setValue({ login: 'jdupont', password: 'secret' });

    // WHEN
    component.onSubmit();

    // THEN
    expect(loginSpy).toHaveBeenCalledWith({ login: 'jdupont', password: 'secret' });
    expect(navigateSpy).toHaveBeenCalledWith(['/students']);
  });
});
