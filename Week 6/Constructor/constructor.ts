class Student{
    StudentName:string;
    course: string;

constructor(StudentName:string,course:string){
    this.StudentName=StudentName;
    this.course=course;
}

displaydetails(){
    console.log("Student name:"+this.StudentName)
    console.log("Course:"+this.course);    
}

}

let student1=new Student("Hari","Playwright with TypeScript")
let student2=new Student("Ram","Selenium with Java")

student1.displaydetails();
student2.displaydetails();
