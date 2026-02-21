import { AfterViewInit, Component, EventEmitter, Input, Output, ViewChild, ViewEncapsulation } from '@angular/core';
import { Course } from '../../models/course';
import { CommonModule } from '@angular/common';
import { Highlighted } from '../../directives/highlighted';

@Component({
  selector: 'course-card',
  imports: [CommonModule,Highlighted],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.css','../../../styles.css'],
  encapsulation:ViewEncapsulation.Emulated
})
export class CourseCard implements AfterViewInit{

 
onCourseViewed() {
 console.log("card component - button clicked "+this.course?.description);
  this.courseEmitter.emit(this.course);
}
cardClasses(){
  return this.course?.category=='BEGGINERS'?'beginner':'';
}
cardStyles(){
  //we can add many more properties based on the conditions and
  //return object at final
  let obj={'text-decoration':'underline','color':'black'};

  return obj;
}

  ngAfterViewInit(): void {
    console.log(this.highlight,"highlight");
  }

  @ViewChild(Highlighted)
  highlight:undefined|Highlighted;

  @Output('courseSelected')
  courseEmitter=new EventEmitter<Course>(); 

  @Input({ required: true })
  index: number|undefined;

  @Input({required:true})
  course:Course| undefined;
}
