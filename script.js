// مصفوفة تخزين بيانات الطلاب

let students = [
    {
        id: "101",
        name: "ولاء علي محمد السيد سرحان",
        average: 45
    },

    {
        id: "102",
        name: "أحمد محمد علي",
        average: 42
    },

    {
        id: "103",
        name: "سارة محمود حسن",
        average: 55
    }
];


// دالة عرض الطلاب في الجدول

function displayStudents() {

    const studentsBody = document.getElementById("studentsBody");

    studentsBody.innerHTML = "";

    students.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.average}</td>
        `;

        studentsBody.appendChild(row);
    });


    // عرض الطلاب المتعثرين

    displayWeakStudents();
}


// دالة إضافة طالب جديد

function addStudent() {

    const studentId = document.getElementById("studentId").value.trim();

    const average = Number(
        document.getElementById("average").value
    );


    // التحقق من البيانات

    if (studentId === "" || isNaN(average)) {

        alert("من فضلك أدخل رقم الطالب والمتوسط.");

        return;
    }


    if (average < 0 || average > 100) {

        alert("يجب أن يكون المتوسط بين 0 و100.");

        return;
    }


    // إضافة الطالب

    students.push({
        id: studentId,
        name: "طالب جديد",
        average: average
    });


    // إعادة عرض البيانات

    displayStudents();


    // تفريغ الحقول

    document.getElementById("studentId").value = "";
    document.getElementById("average").value = "";
}


// دالة عرض الطلاب المتعثرين

function displayWeakStudents() {

    const weakStudentsBody =
        document.getElementById("weakStudentsBody");

    weakStudentsBody.innerHTML = "";


    // البحث عن الطلاب من 40 إلى 49

    const weakStudents = students.filter(function(student) {

        return student.average >= 40 &&
               student.average <= 49;

    });


    // إذا لم يوجد طلاب متعثرين

    if (weakStudents.length === 0) {

        weakStudentsBody.innerHTML = `
            <tr>
                <td colspan="5" class="no-students">
                    لا يوجد طلاب متعثرين
                </td>
            </tr>
        `;

        return;
    }


    // عرض الطلاب المتعثرين

    weakStudents.forEach(function(student) {

        // إضافة 5 درجات رأفة
        // مع عدم تجاوز المتوسط النهائي 50

        const newAverage =
            Math.min(student.average + 5, 50);


        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.average}</td>

            <td>+ 5</td>

            <td class="new-average">
                ${newAverage}
            </td>
        `;

        weakStudentsBody.appendChild(row);
    });
}


// تشغيل البرنامج عند فتح الصفحة

displayStudents();
