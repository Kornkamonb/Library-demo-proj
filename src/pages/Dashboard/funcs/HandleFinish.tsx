import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "../../Dashboard/funcs/GetTableData";

export const handleFinish = async (
  row: any,
  value: string,
  lot_no: string = "ALL"
) => {
  try {
    const url = `${
      import.meta.env.VITE_API_NEST_IP
    }/smart-pth-cross-section/job-list/update-finish-jobs`;
    const body = {
      id: row.id, // ใช้ id จาก row
      finish_job: value, // ค่าที่กรอกจาก dialog
    };

    const response = await axios.patch(url, body);

    if (response.status === 200 && response.data?.status === "OK") {
      Swal.fire({
        icon: "success",
        title: "สำเร็จ",
        text: response.data.message || "Plan Job updated successfully",
        timer: 2000,
        showConfirmButton: false,
      });
      const tableData = await GetDataTable({ lot_no });
      return { success: true, message: response.data.message, data: tableData };
    } else {
      Swal.fire({
        icon: "error",
        title: "ผิดพลาด",
        text: response.data.message || "Update failed",
      });
      return {
        success: false,
        message: response.data.message || "Update failed",
      };
    }
  } catch (err: any) {
    Swal.fire({
      icon: "error",
      title: "Server Error",
      text: err.message || "Cannot connect to server",
    });
    return { success: false, message: err.message || "Server error" };
  }
};
