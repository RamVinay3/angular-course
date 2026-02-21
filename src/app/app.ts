import { AfterViewInit, Component, ElementRef, QueryList, signal, ViewChild, ViewChildren } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { TaskList } from './components/task-list/task-list';
import { CourseCard } from './components/course-card/course-card';
import { Courses } from '../db-data';
import { Course } from './models/course';
import { CommonModule } from '@angular/common';
import { CourseImage } from "./course-image/course-image";
import { Highlighted } from "./directives/highlighted";
import { NgxUnless } from "./directives/ngx-unless";

@Component({
  selector: 'app-root',
  imports: [CourseCard, CommonModule, CourseImage, Highlighted, NgxUnless],
  templateUrl: './app.html',
  styleUrls: ['./app.css','../assets/styles.css'],
})
export class App implements AfterViewInit{
  

  courses:Array<Course>=Courses;
  startDate:Date=new Date(2000,0,1);//01 jan 2000
 
  @ViewChildren(CourseCard,{read:ElementRef})
  cards: QueryList<ElementRef>|undefined;

  addCourse(){
    var obj={
    id: 3,
    description: "Node.js Backend Mastery",
    src:"https://m.media-amazon.com/images/I/61alsGT8dpL._AC_UF1000,1000_QL80_.jpg",
    longDescription:
      "Master backend development using Node.js, Express, REST APIs, authentication, middleware, error handling, and database integration with MongoDB.",
    category: "ADVANCED",
    lessonCount: 50,
  }
    this.courses.push({...obj,id:this.courses.length+1});
  }
 
ngAfterViewInit() {
  //this will let us subscribe to changes 
  //if any change is there , function will be executed.
    this.cards?.changes.subscribe(cards=>console.log(cards));
    
  }
  onCourseClicked(course:Course) {
    console.log(this.cards);
   
  }
  trackCourse(index:number,course:Course){

    return course.id;

  }
}
