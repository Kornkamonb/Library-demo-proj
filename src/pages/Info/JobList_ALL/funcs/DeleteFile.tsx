import axios from "axios";

export async function DeleteFile(id: string) {
  try {
    const formData = new FormData();
    formData.append("id", id);

    const response = await axios.delete(
      `http://10.17.77.111:3030/smart_qa_claim/upload/delete_file/qa_8d_report_att/${id}`
    );

    return response.data;
  } catch (error: any) {
    console.error("Delete error:", error);
    throw error;
  }
}
