import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm {
  @Output() studentAdded = new EventEmitter<{
    name: string;
    age: number;
    grade: number;
  }>();

  studentForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    age: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(18),
    ]),
    grade: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(100),
    ]),
  });

  onSubmit() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const { name, age, grade } = this.studentForm.value;

    this.studentAdded.emit({
      name: name!,
      age: age!,
      grade: grade!,
    });

    this.studentForm.reset();
  }

  get name() {
    return this.studentForm.get('name');
  }
  get age() {
    return this.studentForm.get('age');
  }
  get grade() {
    return this.studentForm.get('grade');
  }
}
