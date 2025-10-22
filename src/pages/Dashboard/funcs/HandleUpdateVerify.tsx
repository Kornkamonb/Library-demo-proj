import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";
import dayjs from "dayjs";

export const handleUpdateVerify = async (row: any, formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/job-list/update-verify`;

    // ✅ เตรียมข้อมูลที่จะส่ง
    const body = {
      id: Number(row.id),
      verify_ref_doc: formData.verify_ref_doc,
      verify_remark: formData.verify_remark,
    };

    const response = await axios.put(url, body);

    // ✅ ตรวจสอบผลลัพธ์จาก backend
    if (response.status === 200 && response.data?.status === "OK") {
      Swal.fire({
        icon: "success",
        title: "อัปเดตสำเร็จ",
        text: response.data.message || "อัปเดต QA Verification สำเร็จ",
        timer: 2000,
        showConfirmButton: false,
      });

      const tableData = await GetDataTable();
      return { success: true, data: tableData };
    }

    // ❌ ถ้าไม่สำเร็จ
    Swal.fire({
      icon: "error",
      title: "เกิดข้อผิดพลาด",
      text: response.data?.message || "อัปเดตไม่สำเร็จ",
    });
    return { success: false };
  } catch (err: any) {
    // ⚠️ กรณีเชื่อมต่อไม่ได้
    Swal.fire({
      icon: "error",
      title: "Server Error",
      text: err.message || "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
    });
    return { success: false, message: err.message };
  }
};
