const subjects = [
    "HTML",
    "CSS",
    "JavaScript",
    "Database",
    "Computer Network"
];

function generateResult() {

    const name = document.getElementById("studentName").value.trim();
    const roll = document.getElementById("rollNumber").value.trim();
    const course = document.getElementById("course").value.trim();
    const semester = document.getElementById("semester").value;

    const markInputs = document.querySelectorAll(".marks");

    // Validate student information
    if (!name || !roll || !course || !semester) {
        showMessage("Please fill all student information.", "error");
        return;
    }

    let marks = [];

    // Validate marks
    for (let input of markInputs) {

        const value = input.value.trim();

        if (value === "" || Number(value) < 0 || Number(value) > 100) {
            showMessage(
                "Please enter valid marks between 0 and 100 for all subjects.",
                "error"
            );
            return;
        }

        marks.push(Number(value));
    }

    // Calculate total
    const total = marks.reduce((sum, mark) => sum + mark, 0);

    // Calculate percentage
    const percentage = total / subjects.length;

    // Check individual subject pass
    const passedAllSubjects = marks.every(mark => mark >= 40);

    // Calculate grade
    let grade;

    if (!passedAllSubjects) {
        grade = "F";
    } else if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B+";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 50) {
        grade = "C";
    } else if (percentage >= 40) {
        grade = "D";
    } else {
        grade = "F";
    }

    const result = passedAllSubjects && percentage >= 40
        ? "PASS"
        : "FAIL";

    // Remark
    let remark;

    if (result === "FAIL") {
        remark = "Needs improvement. Please work harder.";
    } else if (percentage >= 90) {
        remark = "Outstanding performance! Keep it up.";
    } else if (percentage >= 80) {
        remark = "Excellent performance!";
    } else if (percentage >= 70) {
        remark = "Very good performance.";
    } else if (percentage >= 60) {
        remark = "Good performance.";
    } else if (percentage >= 50) {
        remark = "Satisfactory performance.";
    } else {
        remark = "You passed. Keep improving.";
    }

    // Display student details
    document.getElementById("resultName").textContent = name;
    document.getElementById("resultRoll").textContent = roll;
    document.getElementById("resultCourse").textContent = course;
    document.getElementById("resultSemester").textContent = semester;

    // Display date
    const currentDate = new Date();

    document.getElementById("resultDate").textContent =
        "Generated on: " +
        currentDate.toLocaleDateString("en-IN");

    // Display table
    const resultTable = document.getElementById("resultTable");

    resultTable.innerHTML = "";

    subjects.forEach((subject, index) => {

        const mark = marks[index];

        const status = mark >= 40 ? "PASS" : "FAIL";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${subject}</td>
            <td>${mark}</td>
            <td>100</td>
            <td class="${status === "PASS" ? "pass-text" : "fail-text"}">
                ${status}
            </td>
        `;

        resultTable.appendChild(row);
    });

    // Display summary
    document.getElementById("totalMarks").textContent =
        `${total} / 500`;

    document.getElementById("percentage").textContent =
        `${percentage.toFixed(2)}%`;

    document.getElementById("grade").textContent = grade;

    document.getElementById("finalResult").textContent = result;

    document.getElementById("remarkText").textContent = remark;

    // Status badge
    const statusBadge = document.getElementById("statusBadge");

    statusBadge.textContent = result;

    if (result === "PASS") {
        statusBadge.classList.remove("fail");
    } else {
        statusBadge.classList.add("fail");
    }

    // Show result section
    document.getElementById("resultSection").style.display = "block";

    // Remove message
    document.getElementById("message").style.display = "none";

    // Scroll to result
    document.getElementById("resultSection").scrollIntoView({
        behavior: "smooth"
    });
}


function resetForm() {

    document.getElementById("studentName").value = "";
    document.getElementById("rollNumber").value = "";
    document.getElementById("course").value = "";
    document.getElementById("semester").value = "";

    document.querySelectorAll(".marks").forEach(input => {
        input.value = "";
    });

    document.getElementById("resultSection").style.display = "none";

    document.getElementById("message").style.display = "none";
}


function showMessage(message, type) {

    const messageBox = document.getElementById("message");

    messageBox.textContent = message;
    messageBox.style.display = "block";

    if (type === "error") {
        messageBox.style.background = "#fee2e2";
        messageBox.style.color = "#b91c1c";
    } else {
        messageBox.style.background = "#dcfce7";
        messageBox.style.color = "#15803d";
    }
}