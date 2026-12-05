import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { MaterialModule } from '../../shared/material.module';
import { StudentService } from '../../core/service/student.service';
import { StudentRequest } from '../../core/models/Student';

// un seul formulaire pour l'ajout (/students/new) et la modification (/students/:id/edit)
@Component({
  selector: 'app-student-form',
  imports: [CommonModule, MaterialModule, RouterLink],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private studentService = inject(StudentService);
  studentForm: FormGroup = new FormGroup({});
  // null en ajout, l'id de l'étudiant en modification
  studentId: number | null = null;
  submitted: boolean = false;
  loading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    this.studentForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
    // id présent dans l'URL : mode modification, on pré-remplit le formulaire
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.studentId = Number(id);
      this.studentService.findById(this.studentId)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: student => this.studentForm.patchValue(student),
          error: () => this.errorMessage = 'Étudiant introuvable'
        });
    }
  }

  get form() {
    return this.studentForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    if (this.studentForm.invalid) {
      return;
    }
    const student: StudentRequest = this.studentForm.value;
    const request = this.studentId
      ? this.studentService.update(this.studentId, student)
      : this.studentService.create(student);
    this.loading = true;
    request
      .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.loading = false))
      .subscribe({
        next: () => this.router.navigate(['/students']),
        error: (error: HttpErrorResponse) => {
          // les champs sont vérifiés avant l'envoi : un 400 du back veut dire email déjà pris
          this.errorMessage = error.status === 400
            ? 'Cet email est déjà utilisé par un autre étudiant'
            : 'Enregistrement impossible, réessayez plus tard';
        }
      });
  }
}