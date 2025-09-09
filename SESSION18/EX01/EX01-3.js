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

let bestStudent = students[0];

for (let i = 1; i < students.length; i++) {
    if (students[i].mark > bestStudent.mark) {
        bestStudent = students[i];
    }
}

console.log(`Học sinh có điểm cao nhất là:`)
console.log(bestStudent);