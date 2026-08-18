import { Injectable } from '@angular/core';
import { Student } from '../models/student.interface';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = [];

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(name: string, age: number, grade: number): Student[] {
    const newStudent: Student = {
      id: Date.now(),
      name,
      age,
      grade,
      status: grade >= 50 ? 'Passed' : 'Failed',
    };

    this.students = [...this.students, newStudent];
    return this.students;
  }

  deleteStudent(id: number): Student[] {
    this.students = this.students.filter((s) => s.id !== id);
    return this.students;
  }
}
