

let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");



function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}


function displayStudents(data = students) {

    studentList.innerHTML = "";

    data.forEach(student => {

        let row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.email,
            student.age,
            student.course
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.onclick = () => editStudent(student.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteStudent(student.id);

        actions.append(editBtn, deleteBtn);
        row.appendChild(actions);

        studentList.appendChild(row);
    });

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("activeStudents").textContent =
        students.length;
}



function validate(name, email, age, course) {

    const error = document.getElementById("errorMessage");

    if (!name || !email || !age || !course) {
        error.textContent = "All fields are required!";
        return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.textContent = "Invalid email address!";
        return false;
    }

    if (Number(age) < 16 || Number(age) > 100) {
        error.textContent = "Age must be between 16 and 100!";
        return false;
    }

    const editId = document.getElementById("editId").value;

    const emailExists = students.some(student =>
        student.email.toLowerCase() === email.toLowerCase() &&
        student.id !== Number(editId)
    );

    if (emailExists) {
        error.textContent = "Email already exists!";
        return false;
    }

    error.textContent = "";
    return true;
}



form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value.trim();
    const editId = document.getElementById("editId").value;
    if (!validate(name, email, age, course)) return;

    if (editId) {

        const index = students.findIndex(
            student => student.id === Number(editId)
        );
        if (index !== -1) {
            students[index] = {
                ...students[index],
                name,
                email,
                age: Number(age),
                course
            };
        }
        document.getElementById("formTitle").textContent =
            "Add New Student";

        document.getElementById("submitBtn").textContent =
            "Add Student";

    } else {
        const newStudent = {
            id: Date.now(),
            name,
            email,
            age: Number(age),
            course
        };

        students.push(newStudent);
    }

    saveData();
    displayStudents();
    form.reset();

    document.getElementById("editId").value = "";
});


function editStudent(id) {

    const student = students.find(s => s.id === id);

    if (!student) return;

    document.getElementById("editId").value = student.id;
    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("age").value = student.age;
    document.getElementById("course").value = student.course;

    document.getElementById("formTitle").textContent =
        "Update Student";

    document.getElementById("submitBtn").textContent =
        "Update Student";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    students = students.filter(student => student.id !== id);

    saveData();
    displayStudents();
}

document.getElementById("search").addEventListener("input", function() {

    const searchValue = this.value.toLowerCase().trim();

    const filteredStudents = students.filter(student =>

        student.name.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue) ||
        student.course.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
});

displayStudents();
