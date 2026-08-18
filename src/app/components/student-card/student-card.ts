import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student.interface';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css',
})
export class StudentCard {
  @Input() student!: Student;
  @Output() deleteClicked = new EventEmitter<number>();

  showDetails = false;

  toggleDetails() {
    this.showDetails = !this.showDetails;
  }

  delete() {
    this.deleteClicked.emit(this.student.id);
  }

  get performanceLabel(): string {
    const g = this.student.grade;
    if (g >= 95) return 'Excellent';
    if (g >= 80) return 'Very Good';
    if (g >= 65) return 'Good';
    if (g >= 50) return 'Pass';
    return 'Failed';
  }
}
