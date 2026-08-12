const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    loginMessage.textContent = "";

    try {
        const response = await fetch(
            "http://localhost:5000/api/admin/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Login failed."
            );
        }

        // Save login token
        localStorage.setItem("adminToken", data.token);

        loginMessage.textContent = "Login successful ✅";

        // Open dashboard
        setTimeout(() => {
            window.location.href = "admin.html";
        }, 500);

    } catch (error) {

        console.error("Login Error:", error);

        loginMessage.textContent =
            error.message || "Unable to connect to server.";

    } finally {

        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
});