import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api/v1";

// Paste the refreshToken returned by login here
const REFRESH_TOKEN = "eb2e0d32-ac11-42aa-91ab-fae3e2984b31";

async function refreshAccessToken() {

    try {

        console.log("Sending refresh token request...\n");

        const response = await axios.post(
            `${API_BASE_URL}/auth/refresh`,
            {
                refreshToken: REFRESH_TOKEN,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": "true",
                },
            }
        );

        console.log("✅ Refresh successful\n");

        console.log("Status:", response.status);

        console.log("\nResponse:");
        console.log(
            JSON.stringify(response.data, null, 2)
        );

        console.log("\nNew Access Token:");
        console.log(response.data.token);

        console.log("\nRefresh Token:");
        console.log(response.data.refreshToken);

        console.log("\nUser ID:");
        console.log(response.data.userId);

    } catch (error) {

        console.log("❌ Refresh failed\n");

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

refreshAccessToken();