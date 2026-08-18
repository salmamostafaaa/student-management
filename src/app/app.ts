import { Component, OnInit } from '@angular/core';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';
import { StudentService } from './services/student-service.service';
import { Student } from './models/student.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentForm, StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  constructor(private studentService: StudentService) {}

  students: Student[] = [];

  ngOnInit(): void {
    this.students = this.studentService.getStudents();
  }

  handleAddStudent(data: { name: string; age: number; grade: number }) {
    this.students = this.studentService.addStudent(
      data.name,
      data.age,
      data.grade
    );
  }

  handleDeleteStudent = (id: number) => {
    this.students = this.studentService.deleteStudent(id);
  };
}
