
let students = [];

function loadData() {
    let data = localStorage.getItem("students");

    if (data) {
        students = JSON.parse(data);
    }
}

function saveData() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}
