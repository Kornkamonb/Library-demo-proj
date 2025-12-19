import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleUpdateQAConfirm = async (row: any, formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/info/job-list/update-qa-confirm`;

    const body = {
      id: Number(row.id),
      qa_confirm_by: formData.qa_confirm_by,
      qa_confirm_remark: formData.qa_confirm_remark,
    };

    const response = await axios.patch(url, body);

    if (response.status === 200 && response.data?.status === "OK") {
      await Swal.fire({
        icon: "success",
        title: "อัปเดตสำเร็จ",
        text: response.data.message || "อัปเดต QA Confirmation สำเร็จ",
        timer: 2000,
        showConfirmButton: false,
      });

      const tableData = await GetDataTable();
      const newId = response.data.data[0].id;
      return { success: true, data: tableData, id: newId };
    }

    await Swal.fire({
      icon: "error",
      title: "เกิดข้อผิดพลาด",
      text: response.data?.message || "อัปเดตไม่สำเร็จ",
    });
    return { success: false };
  } catch (err: any) {
    await Swal.fire({
      icon: "error",
      title: "Server Error",
      text: err.message || "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
    });
    return { success: false, message: err.message };
  }
};
