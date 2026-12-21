document.addEventListener("DOMContentLoaded", function() {

    loadData();
    displayStudents();

    document.getElementById("studentForm")
    .addEventListener("submit", function(e) {

        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let regno = document.getElementById("regno").value.trim();

        let m = document.getElementById("maths").value;
        let p = document.getElementById("physics").value;
        let c = document.getElementById("chemistry").value;

        if (!validateStudent(name, regno, m, p, c)) {
            return;
        }

        m = Number(m);
        p = Number(p);
        c = Number(c);

        let result = calculateMarks(m, p, c);

        students.push({
            name: name,
            regno: regno,
            maths: m,
            physics: p,
            chemistry: c,
            total: result.total,
            average: result.average,
            grade: result.grade
        });

        saveData();
        displayStudents();

        this.reset();

        alert("Student Added Successfully!");
    });

    document.getElementById("search")
    .addEventListener("input", function() {
        displayStudents(this.value);
    });

});
