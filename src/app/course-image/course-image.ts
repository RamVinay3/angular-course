import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-course-image',
  imports: [],
  templateUrl: './course-image.html',
  styleUrl: './course-image.css',
})
export class CourseImage {

  @Input('src')
  imageUrl!:string;

}
