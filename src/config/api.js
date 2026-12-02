export const API_BASE_URL = "http://localhost:8081"
// export const API_BASE_URL ="http://192.168.1.6:8081";
// export const API_BASE_URL = "https://b149-2401-4900-79f0-348c-b5e3-cb2c-f7cf-a18d.ngrok-free.app";

export function getImageUrl(imagePath) {
	if (!imagePath) {
		return "";
	}

	if (/^(https?:)?\/\//i.test(imagePath)) {
		return imagePath;
	}

	return `${API_BASE_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
}

