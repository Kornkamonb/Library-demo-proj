import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleUpdateEsc = async (row: any, formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/job-list/update-proc-esc`;

    const body = {
      id: Number(row.id),
      product_name: formData.product_name,
      defect_item: formData.defect_item,
      area: formData.area,
      proc_esc: formData.proc_esc,
      proc_esc_desc: formData.proc_esc_desc,
      proc_esc_act_ca: formData.proc_esc_act_ca,
      proc_esc_act_pa: formData.proc_esc_act_pa,
      proc_esc_act_by: formData.proc_esc_act_by,
      proc_esc_act_apprv: formData.proc_esc_act_apprv,
    };

    const response = await axios.put(url, body);

    if (response.status === 200 && response.data?.status === "OK") {
      Swal.fire({
        icon: "success",
        title: "อัปเดตสำเร็จ",
        text: response.data.message || "อัปเดต Process ESC สำเร็จ",
        timer: 2000,
        showConfirmButton: false,
      });

      const tableData = await GetDataTable();
      return { success: true, data: tableData };
    }

    Swal.fire({
      icon: "error",
      title: "เกิดข้อผิดพลาด",
      text: response.data?.message || "อัปเดตไม่สำเร็จ",
    });
    return { success: false };
  } catch (err: any) {
    Swal.fire({
      icon: "error",
      title: "Server Error",
      text: err.message || "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
    });
    return { success: false, message: err.message };
  }
};
