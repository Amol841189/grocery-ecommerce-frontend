import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api/v1";

const EMAIL = "dnyaneshwar@gmail.com";
const PASSWORD = "Pass@123";

async function login() {
    try {
        console.log("Sending login request...\n");

        const response = await axios.post(
            `${API_BASE_URL}/auth/login`,
            {
                email: EMAIL,
                password: PASSWORD,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": "true",
                },
            }
        );

        console.log("✅ Login successful\n");

        console.log("Status:", response.status);

        console.log("\nLogin Response:");
        console.log(JSON.stringify(response.data, null, 2));

        console.log("\nAccess Token:");
        console.log(response.data.token);

        console.log("\nRefresh Token:");
        console.log(response.data.refreshToken);

        console.log("\nUser ID:");
        console.log(response.data.userId);

        console.log("\nName:");
        console.log(response.data.name);

    } catch (error) {

        console.log("❌ Login failed\n");

        if (error.response) {

            console.log("Status:", error.response.status);

            console.log("\nServer Response:");
            console.log(
                JSON.stringify(error.response.data, null, 2)
            );

        } else {

            console.log("Error:", error.message);
        }
    }
}

login();