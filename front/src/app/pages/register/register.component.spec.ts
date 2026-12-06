import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterComponent } from './register.component';
import { provideHttpClient } from '@angular/common/http';
import { UserService } from '../../core/service/user.service';
import { UserMockService } from '../../core/service/user-mock.service';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideHttpClient(),
        // useClass : Angular crée une instance de la doublure
        { provide: UserService, useClass: UserMockService },
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // FU12 : formulaire rempli, l'inscription part avec les 4 champs
  it('should register the agent with the form values', () => {
    // GIVEN
    const userService = TestBed.inject(UserService);
    const registerSpy = jest.spyOn(userService, 'register');
    const agent = { firstName: 'Jean', lastName: 'Dupont', login: 'jdupont', password: 'secret' };
    component.registerForm.setValue(agent);

    // WHEN
    component.onSubmit();

    // THEN
    expect(registerSpy).toHaveBeenCalledWith(agent);
  });

  // FU18 : le bouton de réinitialisation vide le formulaire
  it('should clear the form on reset', () => {
    // GIVEN
    component.registerForm.setValue({ firstName: 'Jean', lastName: 'Dupont', login: 'jdupont', password: 'secret' });
    component.submitted = true;

    // WHEN
    component.onReset();

    // THEN
    expect(component.submitted).toBe(false);
    expect(component.registerForm.value).toEqual({ firstName: null, lastName: null, login: null, password: null });
  });
});
