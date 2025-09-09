const student = {
    id: 1,
    name: "Nguyễn Văn A",
    gender: "nam",
    age: 20,
    mark: 8,
};
const newStudent = {
    id: 2,
    name: "Trần Văn B",
    gender: "nam",
    age: 21,
    mark: 9,
};
const students = [student];
students.push(newStudent);

console.log(`New student: `);
console.log(`ID: ${newStudent.id}`);
console.log(`Name: ${newStudent.name}`);
console.log(`Gender: ${newStudent.gender}`);
console.log(`Age: ${newStudent.age}`);
console.log(`Mark: ${newStudent.mark}`);