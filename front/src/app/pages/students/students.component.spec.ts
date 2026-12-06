import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { StudentsComponent } from './students.component';
import { StudentService } from '../../core/service/student.service';
import { Student } from '../../core/models/Student';

describe('StudentsComponent', () => {
  let component: StudentsComponent;
  let fixture: ComponentFixture<StudentsComponent>;
  let studentService: StudentService;

  const students: Student[] = [
    { id: 1, firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' },
    { id: 2, firstName: 'Louis', lastName: 'Pasteur', email: 'louis.pasteur@test.fr' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentsComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
      .compileComponents();

    // la liste est chargée à l'ouverture de la page : le service est préparé avant
    studentService = TestBed.inject(StudentService);
    jest.spyOn(studentService, 'findAll').mockReturnValue(of(students));

    fixture = TestBed.createComponent(StudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // FU13 : 2 étudiants renvoyés, 2 lignes dans le tableau
  it('should display one row per student', () => {
    // WHEN
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');

    // THEN
    expect(rows.length).toBe(2);
  });

  // FU14 : suppression confirmée, l'étudiant est supprimé et la liste rechargée
  it('should delete the student and reload the list', () => {
    // GIVEN
    jest.spyOn(window, 'confirm').mockReturnValue(true);
    const deleteSpy = jest.spyOn(studentService, 'delete').mockReturnValue(of(undefined));

    // WHEN
    component.onDelete(students[0]);

    // THEN
    expect(deleteSpy).toHaveBeenCalledWith(1);
    // une fois à l'ouverture, une fois après la suppression
    expect(studentService.findAll).toHaveBeenCalledTimes(2);
  });
});
