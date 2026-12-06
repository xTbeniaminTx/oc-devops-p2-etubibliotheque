import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { StudentService } from './student.service';
import { Student, StudentRequest } from '../models/Student';

describe('StudentService', () => {
  let service: StudentService;
  let httpMock: HttpTestingController;

  const request: StudentRequest = { firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@test.fr' };
  const student: Student = { id: 1, ...request };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(StudentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // aucune requête ne doit rester sans réponse
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // FU4 : lister les étudiants
  it('should get all students', () => {
    // WHEN
    let result: Student[] = [];
    service.findAll().subscribe(students => result = students);

    // THEN
    const req = httpMock.expectOne('/api/students');
    expect(req.request.method).toBe('GET');
    req.flush([student, { ...student, id: 2 }]);
    expect(result.length).toBe(2);
  });

  // FU5 : consulter un étudiant
  it('should get the student with id 1', () => {
    // WHEN
    let result: Student | undefined;
    service.findById(1).subscribe(s => result = s);

    // THEN
    const req = httpMock.expectOne('/api/students/1');
    expect(req.request.method).toBe('GET');
    req.flush(student);
    expect(result).toEqual(student);
  });

  // FU6 : ajouter un étudiant
  it('should post the new student', () => {
    // WHEN
    service.create(request).subscribe();

    // THEN
    const req = httpMock.expectOne('/api/students');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(request);
    req.flush(student);
  });

  // FU7 : modifier un étudiant
  it('should put the student with id 1', () => {
    // WHEN
    service.update(1, request).subscribe();

    // THEN
    const req = httpMock.expectOne('/api/students/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(request);
    req.flush(student);
  });

  // FU8 : supprimer un étudiant
  it('should delete the student with id 1', () => {
    // WHEN
    service.delete(1).subscribe();

    // THEN
    const req = httpMock.expectOne('/api/students/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
