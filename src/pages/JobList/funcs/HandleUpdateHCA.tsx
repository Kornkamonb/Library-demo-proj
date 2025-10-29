// HandleUpdateHCA.ts
import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleUpdateHCA = async (formData: any) => {
  if (!formData.id) {
    Swal.fire({
      icon: "warning",
      title: "Invalid ID",
      text: "Please check your data.",
    });
    return { success: false };
  }

  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/job-list/update-hca`;
    const response = await axios.post(url, formData);

    if (response.status === 200 || response.status === 201) {
      Swal.fire({
        icon: "success",
        title: "Saved",
        text: "✅ HCA data updated successfully!",
        timer: 2000,
        showConfirmButton: false,
      });

      const tableData = await GetDataTable();
      return { success: true, data: tableData };
    }

    Swal.fire({
      icon: "error",
      title: "Error",
      text: "❌ Failed to update HCA data.",
    });
    return { success: false };
  } catch (err: any) {
    console.error(err);
    Swal.fire({
      icon: "error",
      title: "Server Error",
      text: err.message || "⚠️ An error occurred while updating HCA data.",
    });
    return { success: false, message: err.message };
  }
};
