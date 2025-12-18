// useHRC.ts
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "../funcs/GetTableData";

export const useHRC = (initialFormData: any) => {
  const [form, setForm] = useState(initialFormData);

  const PostDataHRC = async () => {
    if (!form.id) {
      Swal.fire({
        icon: "warning",
        title: "Invalid ID",
        text: "Please check your data.",
      });
      return { success: false };
    }

    try {
      const url = `${
        import.meta.env.VITE_IP_API
      }SMART_PQE_CLAIM/Quality_Information/Insert_hca`;
      const response = await axios.post(url, form);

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

  return { form, setForm, PostDataHRC };
};
