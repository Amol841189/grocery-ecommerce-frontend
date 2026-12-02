import api from "./api";

export async function downloadInvoice(orderId) {
    const response = await api.get(`/invoices/${orderId}`, {
        responseType: "blob",
    });

    const pdfUrl = URL.createObjectURL(response.data);

    window.open(pdfUrl, "_blank");

    setTimeout(() => {
        URL.revokeObjectURL(pdfUrl);
    }, 10000);
}
