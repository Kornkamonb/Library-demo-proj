// HandleUpdateHCA.ts
import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleUpdateHCA = async (formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/info/job-list/update-hca`;
    const payload = {
      ...formData,
      id_smart_qa_claim_header: Number(formData.id_smart_qa_claim_header), // ✅ บังคับเป็น number
    };

    const response = await axios.patch(url, payload);

    if (response.status === 200 || response.status === 201) {
      await Swal.fire({
        icon: "success",
        title: "Saved",
        text: "✅ HCA data updated successfully!",
        timer: 2000,
        showConfirmButton: false,
      });

      const tableData = await GetDataTable();
      return { success: true, data: tableData };
    }

    await Swal.fire({
      icon: "error",
      title: "Error",
      text: "❌ Failed to update HCA data.",
    });
    return { success: false };
  } catch (err: any) {
    console.error(err);
    await Swal.fire({
      icon: "error",
      title: "Server Error",
      text: err.message || "⚠️ An error occurred while updating HCA data.",
    });
    return { success: false, message: err.message };
  }
};
