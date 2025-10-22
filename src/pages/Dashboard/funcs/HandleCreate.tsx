import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData"; // ฟังก์ชันโหลดตารางใหม่หลังบันทึก

export const handleCreate = async (formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_NEST_IP
    }/smart-qa-claim/job-list/create-job`;

    // ✅ ส่งข้อมูลทั้งหมดจาก dialog
    const body = {
      fac_side: formData.fac_side,
      product_type: formData.product_type,
      car_no: formData.car_no,
      product_name: formData.product_name,
      apn: formData.apn,
      inv_lot_claim: formData.inv_lot_claim,
      defect_item: formData.defect_item,
      area: formData.area,
      claim_failure: formData.claim_failure,
      claim_date: formData.claim_date,
      rtv_date: formData.rtv_date,
      pln_finish_date: formData.pln_finish_date,
      customer: formData.customer,
      photo_att: formData.photo_att,
      sort_yn: formData.sort_yn,
      sort_mark: formData.sort_mark,
      qa_issue_by: formData.qa_issue_by,
    };

    const response = await axios.post(url, body);

    if (response.status === 200 && response.data?.status === "OK") {
      Swal.fire({
        icon: "success",
        title: "บันทึกสำเร็จ",
        text: response.data.message || "สร้างรายการ QA สำเร็จ",
        timer: 2000,
        showConfirmButton: false,
      });

      // ✅ โหลดข้อมูลใหม่หลังบันทึกเสร็จ
      const tableData = await GetDataTable();
      return { success: true, data: tableData };
    } else {
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: response.data.message || "ไม่สามารถบันทึกข้อมูลได้",
      });
      return { success: false };
    }
  } catch (err: any) {
    Swal.fire({
      icon: "error",
      title: "Server Error",
      text: err.message || "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้",
    });
    return { success: false, message: err.message };
  }
};
