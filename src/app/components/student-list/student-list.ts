import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.interface';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [StudentCard, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  @Input() students: Student[] = [];
  @Input() onDelete!: (id: number) => void;

  searchTerm = '';
  sortAscending = true;
  showList = true;

  get filteredStudents(): Student[] {
    let result = this.students.filter((s) =>
      s.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    result = [...result].sort((a, b) =>
      this.sortAscending ? a.grade - b.grade : b.grade - a.grade
    );

    return result;
  }

  get passedCount(): number {
    return this.students.filter((s) => s.status === 'Passed').length;
  }

  get failedCount(): number {
    return this.students.filter((s) => s.status === 'Failed').length;
  }

  toggleSort() {
    this.sortAscending = !this.sortAscending;
  }

  toggleList() {
    this.showList = !this.showList;
  }

  deleteStudent(id: number) {
    this.onDelete(id);
  }
}
