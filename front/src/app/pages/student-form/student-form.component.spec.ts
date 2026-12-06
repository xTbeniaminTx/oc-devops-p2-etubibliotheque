import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';

import { StudentFormComponent } from './student-form.component';
import { StudentService } from '../../core/service/student.service';
import { Student, StudentRequest } from '../../core/models/Student';

describe('StudentFormComponent', () => {
  let component: StudentFormComponent;
  let fixture: ComponentFixture<StudentFormComponent>;
  let studentService: StudentService;
  let router: Router;

  const request: StudentRequest = { firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' };
  const student: Student = { id: 1, ...request };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentFormComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
      .compileComponents();
  });

  // ouvre le formulaire comme si l'URL contenait ces paramètres
  // sans id : ajout (/students/new), avec un id : modification (/students/1/edit)
  function openForm(params: Record<string, string>): void {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: { snapshot: { paramMap: convertToParamMap(params) } }
    });
    studentService = TestBed.inject(StudentService);
    router = TestBed.inject(Router);
    jest.spyOn(studentService, 'findById').mockReturnValue(of(student));
    jest.spyOn(router, 'navigate').mockResolvedValue(true);

    fixture = TestBed.createComponent(StudentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  it('should create', () => {
    openForm({});
    expect(component).toBeTruthy();
  });

  // FU15 : ajout, formulaire rempli, création puis retour à la liste
  it('should create the student and go back to the list', () => {
    // GIVEN
    openForm({});
    const createSpy = jest.spyOn(studentService, 'create').mockReturnValue(of(student));
    component.studentForm.setValue(request);

    // WHEN
    component.onSubmit();

    // THEN
    expect(createSpy).toHaveBeenCalledWith(request);
    expect(router.navigate).toHaveBeenCalledWith(['/students']);
  });

  // FU16 : modification, formulaire pré-rempli, mise à jour puis retour à la liste
  it('should fill the form, update the student and go back to the list', () => {
    // GIVEN
    openForm({ id: '1' });
    const updateSpy = jest.spyOn(studentService, 'update').mockReturnValue(of(student));
    expect(component.studentForm.value).toEqual(request);
    component.studentForm.patchValue({ lastName: 'Sklodowska' });

    // WHEN
    component.onSubmit();

    // THEN
    expect(updateSpy).toHaveBeenCalledWith(1, { ...request, lastName: 'Sklodowska' });
    expect(router.navigate).toHaveBeenCalledWith(['/students']);
  });
});
