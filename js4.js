function displayStudents(searchText = "") {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students
    .filter(s =>
        s.name.toLowerCase().includes(searchText.toLowerCase()) ||
        s.regno.toLowerCase().includes(searchText.toLowerCase())
    )
    .forEach(s => {

        let row = list.insertRow();

        row.insertCell(0).textContent = s.name;
        row.insertCell(1).textContent = s.regno;
        row.insertCell(2).textContent = s.maths;
        row.insertCell(3).textContent = s.physics;
        row.insertCell(4).textContent = s.chemistry;
        row.insertCell(5).textContent = s.total;
        row.insertCell(6).textContent = s.average.toFixed(2);
        row.insertCell(7).textContent = s.grade;

        let action = row.insertCell(8);
        let btn = document.createElement("button");

        btn.textContent = "Delete";

        btn.onclick = function() {
            deleteStudent(s.regno);
        };

        action.appendChild(btn);
    });
}

function deleteStudent(regno) {

    students = students.filter(s => s.regno !== regno);

    saveData();
    displayStudents(document.getElementById("search").value);
}
