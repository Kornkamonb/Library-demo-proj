import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleDelete = async (id: string) => {
  const result = await Swal.fire({
    title: "ยืนยันการอัพเดต",
    text: "กรุณากรอกรหัสเพื่อยืนยัน",
    input: "password",
    inputPlaceholder: "ระบุรหัส...",
    showCancelButton: true,
    confirmButtonText: "ยืนยัน",
    cancelButtonText: "ยกเลิก",
    reverseButtons: true,
  });

  const { isConfirmed, value: password } = result;

  // กดยกเลิก
  if (!isConfirmed) {
    await Swal.fire({
      icon: "info",
      title: "ยกเลิกการอัพเดต",
      timer: 1500,
      showConfirmButton: false,
    });
    return { success: false, message: "cancelled" };
  }

  // กดตกลง แต่ไม่กรอกรหัส
  if (!password) {
    await Swal.fire({
      icon: "warning",
      title: "กรุณากรอกรหัส",
      timer: 1500,
      showConfirmButton: false,
    });
    return { success: false };
  }

  // รหัสผิด
  if (password !== "1111") {
    await Swal.fire({
      icon: "error",
      title: "รหัสไม่ถูกต้อง!",
      text: "กรุณาลองใหม่อีกครั้ง",
      timer: 2000,
      showConfirmButton: false,
    });
    return { success: false, message: "wrong password" };
  }
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/info/job-list/delete-job`;

    // ✅ ส่งข้อมูลพร้อม update_date ปัจจุบัน

    const response = await axios.delete(url, {
      data: {
        id,
      },
    });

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
