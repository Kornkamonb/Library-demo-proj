import axios from "axios";

export async function uploadConfirm(id: string, file: File) {
  try {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("file", file);

    const response = await axios.post(
      "http://10.17.77.111:3030/smart_qa_claim/upload/upload_qa_8d_report_att",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Upload error:", error);
    throw error;
  }
}
