import axios from "axios";
import Swal from "sweetalert2";
import GetDataTable from "./GetTableData";

export const handleCreate = async (formData: any) => {
  try {
    const url = `${
      import.meta.env.VITE_API_IP
    }/smart-qa-claim/info/job-list/create-job`;

    const body = {
      fac_site: formData.fac_site,
      product_type: formData.product_type,
      car_info_no: formData.car_info_no,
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
      sort_yn: formData.sort_yn,
      sort_mark: formData.sort_mark,
      qa_issue_by: formData.qa_issue_by,
      hide_yn: formData.hide_yn,
    };

    const response = await axios.post(url, body);

    if (response.status === 200 && response.data?.status === "OK") {
      await Swal.fire({
        icon: "success",
        title: "บันทึกสำเร็จ",
        text: response.data.message || "สร้างรายการ QA สำเร็จ",
        timer: 2000,
        showConfirmButton: false,
      });

      const newId = response.data.data.id; // <-- id ที่ API ส่งมา
      const tableData = await GetDataTable();

      return {
        success: true,
        data: tableData,
        id: newId,
      };
    } else {
      await Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: response.data.message || "ไม่สามารถบันทึกข้อมูลได้",
      });
      return { success: false };
    }
  } catch (err: any) {
    await Swal.fire({
      icon: "error",
      title: "Server Error",
      text: err.message || "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้",
    });
    return { success: false, message: err.message };
  }
};
