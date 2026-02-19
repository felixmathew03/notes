// //key-value pairs 

// let student = {
//     rollNo:8,
//     name:'Akhil',
//     age:15,
//     class:'10th',
//     marks:[36,75,86,97,42,55],
//     isOnline:false
// }

// // console.log(student.name);
// console.log(student['marks']);

// console.log(student.isOnline);
// student.isOnline = true
// console.log(student.isOnline);
// student.email = 'akhil@test.com'
// console.log(student);

// let marks = {
//     physics:50,
//     chemistry:60,
//     maths:70,
//     hindi:100,
//     english:80,
//     biology:60,
// }


// let students = [
//     {
//     rollNo:1,
//     name:'Akhil',
//     age:15,
//     class:'10th',
//     marks:[36,75,86,97,42,55],
//     isOnline:false
// },
// {
//     rollNo:2,
//     name:'Amal',
//     age:15,
//     class:'10th',
//     marks:[36,75,86,97,42,55],
//     isOnline:false
// },
// {
//     rollNo:3,
//     name:'Aswin',
//     age:15,
//     class:'10th',
//     marks:[36,75,86,97,42,55],
//     isOnline:false
// }
// ]


// for(let student of students){
//     console.log(student);
    
// }

// let str = ''
// students.forEach(student=>{
//     str+=`Name: ${student.name}\n`
    
// })

// alert(str)



//Object()
// const obj1 = new Object();
// obj1.name='Alex'
// console.log(obj1);


// function Student(name,age){
//     this.name=name;
//     this.age=age;
//     this.greet=()=>{ 
//         console.log('Hello! Good Morning...');
        
//     }
// }

// const std1 =new Student('Abin',18)
// console.log(std1.name);
// std1.greet()

// class Student{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
//     getStudent(){
//         console.log('Name:',this.name);
//         console.log('Age:',this.age);
        
//     }
// }

// const std1 = new Student('Alex',19)
// const std2 = new Student('Amal',18)
// const std3 = new Student('Amar',20)
// const std4 = new Student('Alan',21)
// const std5 = new Student('Amith',19)

// std1.getStudent()
// std2.getStudent()
// std3.getStudent()
// std4.getStudent()
// std5.getStudent()


let student = {
    rollNo:8,
    name:'Akhil',
    age:15,
    class:'10th',
    marks:[36,75,86,97,42,55],
    isOnline:false
}

console.log("phone" in student);
console.log(student.hasOwnProperty('rollNo'));


// for(let key in student){
//     console.log(student[key]);
// }

console.log(Object.values(student));
for(let x of Object.values(student)){
    console.log(x);
    
}

console.log(Object.keys(student));
console.log(Object.entries(student));

