import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { StudentDetailComponent } from './student-detail.component';
import { StudentService } from '../../core/service/student.service';
import { Student } from '../../core/models/Student';

describe('StudentDetailComponent', () => {
  let component: StudentDetailComponent;
  let fixture: ComponentFixture<StudentDetailComponent>;
  let studentService: StudentService;

  const student: Student = { id: 1, firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentDetailComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        // la page est ouverte comme sur /students/1
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ id: '1' }) } } },
      ]
    })
      .compileComponents();

    studentService = TestBed.inject(StudentService);
    jest.spyOn(studentService, 'findById').mockReturnValue(of(student));

    fixture = TestBed.createComponent(StudentDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // FU17 : prénom, nom et email de l'étudiant 1 affichés
  it('should display the student details', () => {
    // WHEN
    const text = fixture.nativeElement.textContent;

    // THEN
    expect(studentService.findById).toHaveBeenCalledWith(1);
    expect(text).toContain('Marie');
    expect(text).toContain('Curie');
    expect(text).toContain('marie.curie@test.fr');
  });
});
