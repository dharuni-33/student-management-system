let students = [];

const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const studentList = document.getElementById("studentList");
const error = document.getElementById("error");

function addStudent(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const age = ageInput.value.trim();
  const course = courseInput.value.trim();

  const nameRegex = /^[A-Za-z ]{3,}$/;
  const ageRegex = /^[0-9]{1,2}$/;
  const courseRegex = /^[A-Za-z ]{2,}$/;

  if (!nameRegex.test(name)) {
    error.textContent = "Name must contain only letters and at least 3 characters.";
    return;
  }

  if (!ageRegex.test(age) || age < 1 || age > 99) {
    error.textContent = "Age must be a number between 1 and 99.";
    return;
  }

  if (!courseRegex.test(course)) {
    error.textContent = "Course must contain only letters and at least 2 characters.";
    return;
  }

  const student = {
    name: name,
    age: age,
    course: course
  };

  students.push(student);

  error.textContent = "";

  nameInput.value = "";
  ageInput.value = "";
  courseInput.value = "";

  renderStudents();
}

function renderStudents() {
  studentList.innerHTML = students.map((student, index) => {
    return `
      <tr>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>
          <button class="delete-btn" onclick="deleteStudent(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

function deleteStudent(index) {
  students.splice(index, 1);
  renderStudents();
}