import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleUpdateQAApprove = async (row: any, formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/info/job-list/update-qa-approve`;

    // ✅ ส่งข้อมูลพร้อม update_date ปัจจุบัน
    const body = {
      id: Number(row.id),
      qa_apprv_by: formData.qa_apprv_by,
      hca_require: formData.hca_require,
      qa_apprv_remark: formData.qa_apprv_remark,
    };

    const response = await axios.patch(url, body);

    if (response.status === 200 && response.data?.status === "OK") {
      await Swal.fire({
        icon: "success",
        title: "อัปเดตสำเร็จ",
        text: response.data.message || "อัปเดต QA Approval สำเร็จ",
        timer: 2000,
        showConfirmButton: false,
      });

      // ✅ โหลดข้อมูลใหม่หลังอัปเดตสำเร็จ
      const tableData = await GetDataTable();
      return { success: true, data: tableData };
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
