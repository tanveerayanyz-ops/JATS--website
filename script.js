
// ========================================
// JATS - STUDENT PORTAL SYSTEM
// ========================================


// ===== LOGIN AND REGISTER TABS =====

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");


if (loginTab && registerTab && loginForm && registerForm) {

    loginTab.addEventListener("click", function () {

        loginForm.hidden = false;
        registerForm.hidden = true;

        loginTab.classList.add("active-tab");
        registerTab.classList.remove("active-tab");

    });


    registerTab.addEventListener("click", function () {

        registerForm.hidden = false;
        loginForm.hidden = true;

        registerTab.classList.add("active-tab");
        loginTab.classList.remove("active-tab");

    });

}


// ===== STUDENT REGISTRATION =====

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {

            alert("Passwords do not match!");
            return;

        }

        alert("Registration Successful! You can now login.");

        registerForm.reset();

        if (loginTab) {
            loginTab.click();
        }

    });

}


// ===== STUDENT LOGIN =====

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        if (email.trim() === "" || password.trim() === "") {

            alert("Please enter your email and password.");
            return;

        }

        const studentLogin = document.getElementById("student-login");
        const studentDashboard = document.getElementById("student-dashboard");

        if (studentLogin && studentDashboard) {

            studentLogin.style.display = "none";
            studentDashboard.style.display = "block";

            const welcome = document.getElementById("student-welcome");

            if (welcome) {
                welcome.textContent = "Welcome to your JATS Student Dashboard!";
            }

            studentDashboard.scrollIntoView({ behavior: "smooth" });

        } else {

            alert("Student dashboard section was not found.");

        }

    });

}


// ===== OPEN AVAILABLE TESTS FROM DASHBOARD =====

const availableTests = document.getElementById("available-tests");

const testCard = document.querySelector(
    "#student-dashboard .dashboard-card:nth-child(2)"
);

if (testCard && availableTests) {

    testCard.style.cursor = "pointer";

    testCard.addEventListener("click", function () {

        const studentDashboard = document.getElementById("student-dashboard");

        if (studentDashboard) {
            studentDashboard.style.display = "none";
        }

        availableTests.style.display = "block";

        availableTests.scrollIntoView({ behavior: "smooth" });

    });

}


// ===== DYNAMIC SUBJECT TEST SYSTEM =====

const subjectTests = {

    "Biology": [
        "Cell Biology",
        "Biological Molecules",
        "Enzymes"
    ],

    "Chemistry": [
        "Atomic Structure",
        "Chemical Bonding",
        "Organic Chemistry"
    ],

    "Physics": [
        "Motion",
        "Work and Energy",
        "Waves"
    ],

    "English": [
        "Grammar",
        "Vocabulary",
        "Comprehension"
    ],

    "Logical Reasoning": [
        "Pattern Recognition",
        "Sequences",
        "Analytical Reasoning"
    ]

};


// ===== SHOW SUBJECT TESTS =====

function showSubjectTests(subject) {

    const testList = document.getElementById("subject-test-list");

    const availableSection = document.getElementById("available-tests");

    if (!testList || !availableSection) {
        alert("Available tests section was not found!");
        return;
    }

    if (!subjectTests[subject]) {
        alert("Subject not found!");
        return;
    }

    availableSection.style.display = "block";

    testList.innerHTML = `<h2>${subject} Tests</h2>`;

    subjectTests[subject].forEach(function(test) {

        testList.innerHTML += `
            <div class="dashboard-card">
                <h3>${test}</h3>
                <p>Practice MCQ Test</p>
                <button type="button" onclick="startTest('${test}')">
    Start Test
</button>
            </div>
        `;

    });

    availableSection.scrollIntoView({ behavior: "smooth" });

}
// ===== START TEST FUNCTION =====

function startTest(testName) {

    alert("You selected: " + testName);

}

// ===== JATS SYSTEM END =====


