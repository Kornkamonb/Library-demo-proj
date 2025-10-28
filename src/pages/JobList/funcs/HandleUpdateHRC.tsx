import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData"; // ถ้าต้องโหลด table ใหม่หลัง update

export const handleUpdateHRC = (formData: any, selectedRow: any) => {
  const [form, setForm] = useState({
    car_no: "",
    action_distribution: "",
    hca_no: "",
    distri_to: "",
    doc_issue_date: "",
    plan_date: "",
    resp_dri: "",
    finish_date: "",
    note_result: "",
    approve_by: "",
    approve_date: "",
    id: selectedRow?.id || "",
  });

  const PostDataHRC = async () => {
    if (!formData?.id) {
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

        // ✅ ปิด modal ถ้ามี
        const modal = document.getElementById("hca_report_MODAL") as any;
        if (modal?.close) modal.close();

        // ✅ โหลด table ใหม่ถ้าจำเป็น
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
      console.error("Error updating HCA data:", err);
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
