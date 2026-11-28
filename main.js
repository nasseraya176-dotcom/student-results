class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set name(value) {
        if (!value || !value.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }
        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    set grade1(value) {
        this.#checkGrade(value, "الدرجة الأولى");
        this.#grade1 = Number(value);
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        this.#checkGrade(value, "الدرجة الثانية");
        this.#grade2 = Number(value);
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        this.#checkGrade(value, "الدرجة الثالثة");
        this.#grade3 = Number(value);
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        this.#checkGrade(value, "نسبة الحضور");
        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    #checkGrade(value, fieldName) {
        if (value === "" || value === null || value === undefined) {
            throw new Error(`من فضلك أدخل ${fieldName}`);
        }

        if (!Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error(`${fieldName} يجب أن تكون من 0 إلى 100`);
        }
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// قائمة الطلاب
let studentsList = [];

// عناصر الصفحة
const addButton = document.querySelector(".btn-primary");
const mercyButton = document.querySelector(".btn-success");

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

// إضافة طالب
addButton.addEventListener("click", function () {
    try {
        const student = new Student(
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        studentsList.push(student);

        errorBox.textContent = "";
        displayStudents();

        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";

    } catch (error) {
        errorBox.textContent = error.message;
    }
});

// عرض الطلاب
function displayStudents() {
    studentsBox.innerHTML = `
        <table class="table table-bordered mt-3">
            <thead>
                <tr>
                    <th>اسم الطالب</th>
                    <th>الدرجة الأولى</th>
                    <th>الدرجة الثانية</th>
                    <th>الدرجة الثالثة</th>
                    <th>الحضور</th>
                    <th>المتوسط</th>
                </tr>
            </thead>
            <tbody>
                ${studentsList.map(student => `
                    <tr>
                        <td>${escapeHTML(student.name)}</td>
                        <td>${student.grade1}</td>
                        <td>${student.grade2}</td>
                        <td>${student.grade3}</td>
                        <td>${student.attendance}%</td>
                        <td>${student.average.toFixed(2)}</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

// لجنة الرأفة
mercyButton.addEventListener("click", function () {
    const mercyStudents = studentsList.filter(student =>
        student.average >= 40 && student.average < 50
    );

    const updatedStudents = mercyStudents.map(student => ({
        name: student.name,
        average: student.average + 5
    }));

    const total = updatedStudents.reduce(
        (sum, student) => sum + student.average,
        0
    );

    const average = updatedStudents.length > 0
        ? total / updatedStudents.length
        : 0;

    reportBox.innerHTML = `
        <h5>تقرير لجنة الرأفة</h5>
        <p>عدد الطلاب المستفيدين: ${updatedStudents.length}</p>
        <p>متوسط الدرجات بعد إضافة 5 درجات: ${average.toFixed(2)}</p>
        <ul>
            ${updatedStudents.map(student => `
                <li>${escapeHTML(student.name)} - ${student.average.toFixed(2)}</li>
            `).join("")}
        </ul>
    `;
});

// حماية أسماء الطلاب
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}