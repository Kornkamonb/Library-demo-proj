import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleEditJob = async (row: any, formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/job-list/edit-job`;

    const body = {
      id: Number(row.id),
      fac_site: formData.fac_site,
      product_type: formData.product_type,
      car_no: formData.car_no,
      product_name: formData.product_name,
      apn_no: formData.apn_no,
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
      qa_issue_date: formData.qa_issue_date,
    };

    const response = await axios.patch(url, body);

    if (response.status === 200 && response.data?.status === "OK") {
      Swal.fire({
        icon: "success",
        title: "🎉 อัปเดตสำเร็จ",
        text: response.data.message || "อัปเดตข้อมูล QA สำเร็จ",
        timer: 2000,
        showConfirmButton: false,
      });

      // ✅ โหลดตารางใหม่หลังอัปเดตสำเร็จ
      const tableData = await GetDataTable();
      return { success: true, data: tableData };
    }

    Swal.fire({
      icon: "error",
      title: "❌ เกิดข้อผิดพลาด",
      text: response.data?.message || "ไม่สามารถอัปเดตข้อมูลได้",
    });

    return { success: false };
  } catch (err: any) {
    Swal.fire({
      icon: "error",
      title: "🚨 Server Error",
      text: err.message || "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
    });
    return { success: false, message: err.message };
  }
};
