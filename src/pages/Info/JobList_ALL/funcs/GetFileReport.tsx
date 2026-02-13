import axios from "axios";

export async function GetFile(file: string) {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.get(
      `http://10.17.77.111:3030/smart_qa_claim/upload/download/${file}`,
      {
        responseType: "blob",
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Upload error:", error);
    throw error;
  }
}
