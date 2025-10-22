import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleUpdateRc = async (row: any, formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/job-list/update-proc-rc`;

    const body = {
      id: Number(row.id),
      product_name: formData.product_name,
      defect_item: formData.defect_item,
      area: formData.area,
      proc_rc: formData.proc_rc,
      proc_rc_desc: formData.proc_rc_desc,
      proc_rc_act_ca: formData.proc_rc_act_ca,
      proc_rc_act_pa: formData.proc_rc_act_pa,
      proc_rc_act_by: formData.proc_rc_act_by,
      proc_rc_act_apprv: formData.proc_rc_act_apprv,
    };

    const response = await axios.put(url, body);

    if (response.status === 200 && response.data?.status === "OK") {
      Swal.fire({
        icon: "success",
        title: "อัปเดตสำเร็จ",
        text: response.data.message || "อัปเดต Process RC สำเร็จ",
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
