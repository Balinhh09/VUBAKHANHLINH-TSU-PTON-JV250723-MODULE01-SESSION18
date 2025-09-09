const formElement = document.getElementById("form");
const inputNameElement = document.getElementById("inputName");
const inputAgeElement = document.getElementById("inputAge");
const inputClassElement = document.getElementById("inputClass");
const tbodyElement = document.getElementById("tbody");
const btnSubmit = document.getElementById("btn-submit");

const students = [];
let type = "add";
let indexEdit = null;

function renderStudent() {
  const studentMaps = students.map(function (element, index) {
    return `
            <tr>
                <td>${index + 1}</td>
                <td>${element.name}</td>
                <td>${element.age}</td>
                <td>${element.className}</td>
                <td>
                <button onclick='handleEdit(${
                  element.id
                }, ${index})'>Sửa</button>
                <button onclick="handleDelete(${element.id})">Xóa</button>
                </td>
            </tr>
        `;
  });

  const convertStudents = studentMaps.join("");

  tbodyElement.innerHTML = convertStudents;
}

renderStudent();

function resetInputs() {
  inputNameElement.value = "";
  inputAgeElement.value = "";
  inputClassElement.value = "";
}

formElement.addEventListener("submit", function (event) {
  event.preventDefault();

  if (
    inputNameElement.value &&
    inputAgeElement.value &&
    inputClassElement.value
  ) {
    if (type === "add") {
      const student = {
        id: Math.ceil(Math.random() * 1000000),
        name: inputNameElement.value,
        age: inputAgeElement.value,
        className: inputClassElement.value,
      };

      students.push(student);
    } else {
      students[indexEdit].name = inputNameElement.value;
      students[indexEdit].age = inputAgeElement.value;
      students[indexEdit].className = inputClassElement.value;

      type = "add";

      indexEdit = null;

      btnSubmit.textContent = "Thêm sinh viên";
    }

    renderStudent();

    resetInputs();
  }
});

function handleDelete(id) {
  const findIndexStudent = students.findIndex(function (element) {
    if (element.id === id) {
      return element;
    }
  });

  if (findIndexStudent !== -1) {
    students.splice(findIndexStudent, 1);

    renderStudent();
  }
}

function handleEdit(id, index) {
  btnSubmit.textContent = "Sửa sinh viên";

  const findStudent = students.find(function (element) {
    if (element.id === +id) {
      return element;
    }
  });

  inputNameElement.value = findStudent.name;
  inputAgeElement.value = findStudent.age;
  inputClassElement.value = findStudent.className;

  type = "edit";

  indexEdit = index;
}