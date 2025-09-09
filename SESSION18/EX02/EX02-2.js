let courses = [
  {
    id: 1,
    name: 'HTML',
    Complete: false
  },
  {
    id: 2,
    name: 'CSS',
    Complete: false
  },
  {
    id: 3,
    name: 'Basic of javascript',
    Complete: false
  },
  {
    id: 4,
    name: 'Node package Manager (npm)',
    Complete: false
  },
  {
    id: 5,
    name: 'Git',
    Complete: false
  }
];

while (true) {
  let userInput = prompt("Please input C/R/U/D/E to manage your courses list");

  if (userInput === "C") {
    let name = prompt("Please input new course name:");
    let status = prompt(`Have you completed ${name} yet? (true/false):`).toLowerCase() === "true";
    let newCourse = {
      id: Math.random(),
      name: name,
      Complete: status,
    };
    courses.push(newCourse);

    displayCourses();
  } else if (userInput === "R") {

    displayCourses();
  } else if (userInput === "U") {
    let index = +prompt("Please input the course that you want to update (1, 2, 3...): ") - 1;

    if (index >= 0 && index < courses.length) {
      let updatedName = prompt("Please input new name course: ");
      let updatedStatus = prompt(`Please input new status for ${updatedName} (true/false):`).toLowerCase() === 'true';

      courses[index].name = updatedName;
      courses[index].Complete = updatedStatus;

      displayCourses();
    } else {
      console.log("Course not found");
    }
  } else if (userInput === "D") {
    let deletedIndex = +prompt("Please input the course that you want to delete (1, 2, 3...): ") - 1;

    if (deletedIndex >= 0 && deletedIndex < courses.length) {
      courses.splice(deletedIndex, 1);
      displayCourses();
    } else {
      console.log("Course not found");
    }
  } else if (userInput === "E") {
    console.log("Thank you for coming to Rikkei Academy.");
    break;
  } else {
    console.log("Invalid command");
  };
};

function displayCourses() {
  console.log("Your courses list: ");
  courses.forEach((courses, index) => {
    console.log(`${index + 1}. ${courses.name}`);
    console.log(`Complete:`, courses.Complete);
  });
}