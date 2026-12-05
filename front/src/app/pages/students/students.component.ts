import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { Student } from '../../core/models/Student';
import { StudentService } from '../../core/service/student.service';

// liste des étudiants : chargée à l'ouverture de la page, rechargée après une suppression
@Component({
  selector: 'app-students',
  imports: [RouterLink],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent implements OnInit {
  private studentService = inject(StudentService);
  private destroyRef = inject(DestroyRef);
  students: Student[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';
    this.studentService.findAll()
      .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.loading = false))
      .subscribe({
        next: students => this.students = students,
        error: () => this.errorMessage = 'Impossible de charger les étudiants'
      });
  }

  // confirmation avant suppression : l'action est définitive
  onDelete(student: Student): void {
    if (!confirm(`Supprimer ${student.firstName} ${student.lastName} ?`)) {
      return;
    }
    this.studentService.delete(student.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.loadStudents(),
        error: () => this.errorMessage = 'Suppression impossible'
      });
  }
}
