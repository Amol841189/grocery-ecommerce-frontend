import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api/v1";

// Paste the "token" from the login response here
const ACCESS_TOKEN = "eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJVU1ItMjNFMUFCREFEMDgxIiwiaWF0IjoxNzg5NzIxMjU0LCJleHAiOjE3ODk3MjIxNTR9.UM9cI7siJLcAzlqaII3X8_g2UROBmJ18IZlwoMWMCLQ--UK4W0I_NQFSlN2k8qZd";

async function logout() {
    try {
        console.log("Sending logout request...\n");

        const response = await axios.post(
            `${API_BASE_URL}/auth/logout`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${ACCESS_TOKEN}`,
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": "true",
                },
            }
        );

        console.log("✅ Logout successful\n");

        console.log("Status:", response.status);
        console.log("Response:", response.data);

    } catch (error) {

        console.log("❌ Logout failed\n");

        if (error.response) {

            console.log("Status:", error.response.status);

            console.log(
                "Response:",
                JSON.stringify(error.response.data, null, 2)
            );

        } else {

            console.log("Error:", error.message);
        }
    }
}

logout();