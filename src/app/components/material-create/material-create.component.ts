import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MaterialService } from '../../services/material.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-material-create',
  imports: [CommonModule, FormsModule],
  templateUrl: './material-create.component.html',
  styleUrl: './material-create.component.scss'
})
export class MaterialCreateComponent implements OnInit {

  model = {
    course_code: '',
    course_name: '',
    professor: '',
    semester: '',
    title: '',
    url: '',
    description: ''
  };

  submitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private readonly materialService: MaterialService,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    // If not logged in, go to login
    if (!this.authService.getToken()) {
      this.router.navigate(['/login']);
    }
  }

  submit(): void {
    this.errorMessage = null;
    this.successMessage = null;

    if (!this.authService.getToken()) {
      this.errorMessage = 'You must be logged in.';
      this.router.navigate(['/login']);
      return;
    }

    // Minimal client-side validation aligned with API rules
    const required = ['course_code','course_name','professor','semester','title','url'] as const;
    for (const k of required) {
      if (!this.model[k] || this.model[k].trim().length === 0) {
        this.errorMessage = 'Please fill all required fields.';
        return;
      }
    }

    const url = this.model.url.trim();
    if (!(url.startsWith('http://') || url.startsWith('https://'))) {
      this.errorMessage = 'URL must start with http:// or https://';
      return;
    }

    // Semester format: YYYY.N where N=1,2,3
    const sem = this.model.semester.trim();
    if (!/^\d{4}\.[123]$/.test(sem)) {
      this.errorMessage = 'Semester must be in format YYYY.N (N = 1, 2, or 3).';
      return;
    }

    this.submitting = true;

    const payload: any = {
      course_code: this.model.course_code.trim(),
      course_name: this.model.course_name.trim(),
      professor: this.model.professor.trim(),
      semester: sem,
      title: this.model.title.trim(),
      url: url,
    };

    const desc = this.model.description?.trim();
    if (desc) payload.description = desc;

    this.materialService.create(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.successMessage = 'Material created!';
        // Navigate back to list
        this.router.navigate(['/materials']);
      },
      error: (err) => {
        this.submitting = false;
        // Try to show API error format {"error":"message"}
        const apiMsg = err?.error?.error;
        this.errorMessage = apiMsg ? String(apiMsg) : 'Failed to create material.';
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/materials']);
  }
}
