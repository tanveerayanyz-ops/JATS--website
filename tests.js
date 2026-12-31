
// ========================================
// JATS - ONLINE TEST PORTAL
// ========================================

const startTestButton = document.getElementById("start-test");
const testPortal = document.getElementById("test-portal");
const mcqScreen = document.getElementById("mcq-screen");

if (startTestButton && testPortal && mcqScreen) {

    startTestButton.addEventListener("click", function () {

        mcqScreen.style.display = "block";

        mcqScreen.innerHTML = `
            <h2>JATS Online Test Portal</h2>

            <h3>No Tests Available</h3>

            <p>
                New practice tests will be added soon.
                Please visit again.
            </p>
        `;

        testPortal.style.display = "none";

    });

}
