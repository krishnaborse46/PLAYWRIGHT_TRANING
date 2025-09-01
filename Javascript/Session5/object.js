
//JS is not a Object oriented language 

/** 
 * 
 * Obeject are stored in Key Value parir and light weight 
*/
let student={
    name:"krishna", 
    rollno:7, 
    dept:"CM"
}
console.log(student)
console.log(student.name)

console.log(student['name'],student['rollno'],student['dept'])//2 ways access using key obejctvariablename['key'] key will string type 

student.name="Krishna Borse"

console.log(student)


let students={
    name:"Rupa", 
    rollno:6, 
    dept:"IT",
    display: function()
    
    {
        console.log(`name: ${this.name} rollno: ${this.rollno} dept: ${this.dept}`)

    }
}

students.display();
