

import axios from "axios";

const API_BASE_URL = "http://localhost:8081/api/v1";

const ACCESS_TOKEN = "eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJVU1ItMjNFMUFCREFEMDgxIiwiaWF0IjoxNzg5NzE4NzkxLCJleHAiOjE3ODk3MTg4NTF9.i8lT_xs-MKsNqTTPlh9rX8ceGSn2b5nmeiRO_GOEi15vvfEyW1_AFFx1ZnQEd-Jt";

async function logout() {
    try {

        const response = await axios.post(
            `${API_BASE_URL}/auth/logout`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${ACCESS_TOKEN}`,
                    "Content-Type": "application/json",
                },
            }
        );

        console.log("STATUS:", response.status);
        console.log("RESPONSE:", response.data);

    } catch (error) {

        console.log("LOGOUT FAILED");

        console.log(
            "STATUS:",
            error.response?.status
        );

        console.log(
            "RESPONSE:",
            error.response?.data
        );
    }
}

logout();