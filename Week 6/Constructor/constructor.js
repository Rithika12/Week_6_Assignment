var Student = /** @class */ (function () {
    function Student(StudentName, course) {
        this.StudentName = StudentName;
        this.course = course;
    }
    Student.prototype.displaydetails = function () {
        console.log("Student name:" + this.StudentName);
        console.log("Course:" + this.course);
    };
    return Student;
}());
var student1 = new Student("Hari", "Playwright with TypeScript");
var student2 = new Student("Ram", "Selenium with Java");
student1.displaydetails();
student2.displaydetails();
