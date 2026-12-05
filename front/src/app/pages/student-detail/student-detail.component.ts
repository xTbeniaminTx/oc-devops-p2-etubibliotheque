import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Student } from '../../core/models/Student';
import { StudentService } from '../../core/service/student.service';

// fiche d'un étudiant, l'id vient de l'URL /students/:id
@Component({
  selector: 'app-student-detail',
  imports: [RouterLink],
  templateUrl: './student-detail.component.html',
  styleUrl: './student-detail.component.css'
})
export class StudentDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  private studentService = inject(StudentService);
  student: Student | null = null;
  errorMessage: string = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.studentService.findById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: student => this.student = student,
        error: () => this.errorMessage = 'Étudiant introuvable'
      });
  }
}