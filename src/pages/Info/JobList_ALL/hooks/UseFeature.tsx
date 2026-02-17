import { useState, useEffect } from "react";
import GetDataTable from "../funcs/GetTableData";
import { handleCreate } from "../funcs/HandleCreate";
import { handleUpdateEsc } from "../funcs/HandleUpdateEsc";
import { handleUpdateQAConfirm } from "../funcs/HandleUpdateQAConfirm";
import { handleUpdateRc } from "../funcs/HandleUpdateRc";
import { handleUpdateVerify } from "../funcs/HandleUpdateVerify";
import { handleUpdateQAApprove } from "../funcs/HandleUpdateQAApprv";
import { handleUpdateHCA } from "../funcs/HandleUpdateHCA";
import { handleEditJob } from "../funcs/HandleEditJob";
import { uploadCreate } from "../funcs/HandleUpload";
import { uploadConfirm } from "../funcs/HandleUploadFile";
import { GetPhoto } from "../funcs/GetPhotoAtt";
import { GetFile } from "../funcs/GetFileReport";
import { handleDelete } from "../funcs/HandleDeleteJob";
import { DeleteFile } from "../funcs/DeleteFile";
import { DeleteImage } from "../funcs/DeleteImage";
import GetDataExport from "../funcs/GetDataExport";
import GetCardData from "../funcs/GetCardData";

interface CarData {
  /* Identity */
  car_no: string;
  product_type: string;
  product_name: string;
  area: string;

  defect_item: string;
  claim_failure: string;

  fac_site: string;
  apn_no: string;
  inv_lot_claim: string;
  customer: string;

  /* Dates */
  claim_date: string | null;
  rtv_date: string | null;
  pln_finish_date: string | null;

  status: string;
  photo_att?: string | null;

  /* Sort / Rescreen */
  sort_yn: string;
  sort_mark: string;

  /* Occurance */
  proc_rc: string;
  proc_rc_desc: string;

  proc_rc_act_ca: string;
  proc_rc_act_pa: string;
  proc_rc_act_by: string;
  proc_rc_date: string | null;
  proc_rc_act_apprv: string;

  /* Escape */
  proc_esc: string;
  proc_esc_desc: string;

  proc_esc_act_ca: string;
  proc_esc_act_pa: string;
  proc_esc_act_by: string;
  proc_esc_date: string | null;
  proc_esc_act_apprv: string;

  /* QA */
  qa_issue_by: string;
  qa_issue_date: string | null;

  qa_confirm_by: string;
  qa_confirm_remark: string;
  qa_confirm_date: string | null;

  qa_apprv_by: string;
  qa_apprv_date: string | null;

  /* Verification */
  hca_require: string;
  verify_ref_doc: string | null;
  verify_ref_date: string | null;
  verify_remark: string | null;

  qa_8d_report_att: string | null;
}

export const UseFeature = () => {
  const [tableData, setTableData] = useState<any[]>([]);
  const [tableDataLoading, setTableDataLoading] = useState<boolean>(false);
  const [openTableDialog, setOpenTableDialog] = useState(false);
  const [openDialogRC, setOpenDialogRC] = useState(false);
  const [openDialogCreate, setOpenDialogCreate] = useState(false);
  const [openDialogESC, setOpenDialogESC] = useState(false);
  const [openDialogConfirm, setOpenDialogConfirm] = useState(false);
  const [openDialogApproval, setOpenDialogApproval] = useState(false);
  const [openDialogVerify, setOpenDialogVerify] = useState(false);
  const [openDialogEdit, setOpenDialogEdit] = useState(false);
  const [openDialogHRC, setOpenDialogHRC] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [dataExport, setDataExport] = useState<any[]>([]);
  const [cardData, setCardData] = useState<any[]>([]);
  const [allTableData, setAllTableData] = useState<[]>([]);
  const [openViewDialog, setOpenViewDialog] = useState<boolean>(false);

  const [viewData, setViewData] = useState<CarData | null>(null);

  const initialFormState = {
    id: "",
    fac_site: "",
    product_type: "",
    car_info_no: "",
    product_name: "",
    apn_no: "",
    inv_lot_claim: "",
    defect_item: "",
    area: "",
    claim_failure: "",
    claim_date: "",
    rtv_date: "",
    pln_finish_date: "",
    customer: "",
    sort_yn: "",
    sort_mark: "",
    qa_issue_by: "",
    hide_yn: "N",
  };
  const [formData, setFormData] = useState(initialFormState);

  interface HCAForm {
    id_smart_qa_claim_header: any;
    car_no: string;
    action_distribution: string;
    hca_no: string;
    distri_to: string;
    doc_issue_date: string;
    plan_date: string;
    resp_dri: string;
    finish_date: string;
    note_result: string;
    approve_by: string;
    approve_date: string;
  }

  const initialFormHCA: HCAForm = {
    id_smart_qa_claim_header: "",
    car_no: "",
    action_distribution: "",
    hca_no: "",
    distri_to: "",
    doc_issue_date: "",
    plan_date: "",
    resp_dri: "",
    finish_date: "",
    note_result: "",
    approve_by: "",
    approve_date: "",
  };

  const [formHCA, setFormHCA] = useState<HCAForm>(initialFormHCA);

  const fetchTableData = async () => {
    try {
      setTableDataLoading(true);
      const response = await GetDataTable();
      if (response && response.data) {
        setAllTableData(response.data);
        setTableData(response.data);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setTableDataLoading(false);
      setFormData(initialFormState);
    }
  };

  const handleClearStatus = () => {
    setTableData(allTableData);
  };

  const handleStatusClick = async (status: string) => {
    try {
      setTableDataLoading(true);

      const response = await GetDataTable();
      if (response?.data) {
        const filteredData = response.data.filter(
          (item: any) => item.status === status
        );

        setTableData(filteredData);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setTableDataLoading(false);
    }
  };

  const handleViewClick = async (row: any) => {
    try {
      setTableDataLoading(true);

      console.log("row:", row);

      // if (!row?.photo_att)  return;

      await handleGetImage(row.photo_att);
      setViewData(row);
      setOpenViewDialog(true);
    } catch (err) {
      console.error("View failed:", err);
    } finally {
      setTableDataLoading(false);
    }
  };

  const fetchCardData = async () => {
    try {
      const response = await GetCardData();
      if (response && response.data) {
        setCardData(response.data);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };
  const fetchDataExport = async () => {
    try {
      setTableDataLoading(true);
      const response = await GetDataExport();
      if (response && response.data) {
        setDataExport(response.data);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setTableDataLoading(false);
      setFormData(initialFormState);
    }
  };

  useEffect(() => {
    fetchTableData();
    fetchCardData();
    fetchDataExport();
  }, []);

  const handleClickCreate = (row: any) => {
    setSelectedRow(row);
    setOpenDialogCreate(true);
    setFormData(initialFormState);
  };

  const handleCloseDialogCreate = () => {
    setOpenDialogCreate(false);
  };

  const handleOpenDialogHCA = (row: any) => {
    setSelectedRow(row);
    setFormHCA({ ...initialFormHCA, id_smart_qa_claim_header: Number(row.id) }); // ใส่ค่าเริ่มต้นให้ dialog
    setOpenDialogHRC(true);
  };
  const handleCloseDialogHCA = () => {
    setOpenDialogHRC(false);
  };

  const handleSubmitDialogHCA = async (formData: any) => {
    if (!formData) {
      console.error("No selected row");
      return;
    }
    const result = await handleUpdateHCA(formData); // เรียกฟังก์ชันธรรมดา
    if (result.success) {
      setOpenDialogHRC(false);
      setSelectedRow(null);
      await fetchTableData();
      setFormData(initialFormState); // reset formData
    }
  };

  const handleOpenRCDialog = (row: any) => {
    setSelectedRow(row);
    setOpenDialogRC(true);
  };
  const handleCloseRCDialog = () => {
    setOpenDialogRC(false);
  };

  const handleSubmitProcRC = async (formData: any) => {
    if (!selectedRow) {
      console.error("No selected row");
      return;
    }

    const result = await handleUpdateRc(selectedRow, formData);
    if (result.success) {
      setOpenDialogRC(false);
      setSelectedRow(null);
      await fetchTableData();
      setFormData(initialFormState);
    }
  };

  const handleOpenESCDialog = (row: any) => {
    setSelectedRow(row);
    setOpenDialogESC(true);
  };
  const handleCloseESCDialog = () => {
    setOpenDialogESC(false);
  };

  const handleSubmitProcESC = async (formData: any) => {
    console.log("Form Data from DialogQAApproval:", formData);
    await handleUpdateEsc(selectedRow, formData);

    setOpenDialogESC(false);

    await fetchTableData();
    setFormData(initialFormState);
  };

  const handleOpenConfirmDialog = async (row: any) => {
    setSelectedRow(row);
    setOpenDialogConfirm(true);
  };
  const handleCloseConfirmDialog = () => {
    setOpenDialogConfirm(false);
  };

  const handleOpenApprovalDialog = (row: any) => {
    setSelectedRow(row);
    setOpenDialogApproval(true);
  };
  const handleCloseApprovalDialog = () => {
    setOpenDialogApproval(false);
  };

  const handleSubmitQAApprv = async (formData: any) => {
    console.log("Form Data from DialogQAApproval:", formData);
    await handleUpdateQAApprove(selectedRow, formData);
    setOpenDialogApproval(false);
    await fetchTableData();
    setFormData(initialFormState);
  };
  const handleOpenVerifyDialog = (row: any) => {
    setSelectedRow(row);
    setOpenDialogVerify(true);
  };
  const handleCloseVerifyDialog = () => {
    setOpenDialogVerify(false);
  };

  const handleSubmitQAVerify = async (formData: any) => {
    console.log("Form Data from DialogQAVerify:", formData);
    await handleUpdateVerify(selectedRow, formData);

    setOpenDialogVerify(false);
    await fetchTableData();
    setFormData(initialFormState);
  };

  const handleOpenTableDialog = () => {
    setOpenTableDialog(true);
  };

  const handleCloseTableDialog = () => {
    setOpenTableDialog(false);
  };

  const handleOpenEditDialog = async (row: any) => {
    setSelectedRow(row);
    await handleGetImage(row.photo_att);
    setOpenDialogEdit(true);
  };

  const handleCloseEditDialog = () => {
    setOpenDialogEdit(false);
  };

  const handleSubmitEdit = async (formData: any, file: File | null) => {
    if (!selectedRow) {
      console.error("No selected row");
      return;
    }

    const result = await handleEditJob(selectedRow, formData);
    if (result.success) {
      setOpenDialogEdit(false);
      setSelectedRow(null);
      await fetchTableData();
      setFormData(initialFormState);
    }
    if (file) {
      await handleUploadCreate(formData.id, file);
    }
    await fetchCardData();
    await fetchTableData();
    await fetchDataExport();
  };

  const handleUploadCreate = async (id: string, file: File) => {
    const result = await uploadCreate(id, file);
    console.log("Upload result:", result);
  };

  const handleGetImage = async (file?: string | null) => {
    try {
      if (!file) {
        setImageUrl("");
        return;
      }

      const result = await GetPhoto(file);

      // ❗ กรณี backend ส่ง [] มา
      if (!result || Array.isArray(result)) {
        console.warn("No image found:", result);
        setImageUrl("");
        return;
      }

      // ❗ ต้องเป็น Blob เท่านั้น
      if (!(result instanceof Blob)) {
        console.error("Invalid image type:", result);
        setImageUrl("");
        return;
      }

      const url = URL.createObjectURL(result);
      setImageUrl(url);
    } catch (error) {
      console.error("Get image failed:", error);
      setImageUrl("");
    }
  };

  const handleGetFile = async (file?: string | null) => {
    try {
      if (!file) return;

      const result = await GetFile(file);

      if (!result || !(result instanceof Blob)) {
        console.error("Invalid file:", result);
        return;
      }

      const url = URL.createObjectURL(result);

      const link = document.createElement("a");
      link.href = url;
      link.download = file; // ชื่อไฟล์ตอนเซฟ
      document.body.appendChild(link);

      link.click();

      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const handleUploadConfirm = async (id: string, file: File) => {
    const result = await uploadConfirm(id, file);
    console.log("Upload result:", result);
  };

  const handleSubmitDialogCreate = async (data: any) => {
    const response = await handleCreate(data);
    if (response.success && response.id) {
      await fetchTableData();
      handleCloseDialogCreate();
      setFormData(initialFormState);
      return response.id;
    }
    return null;
  };

  const handleCreateAndUpload = async (formData: any, file: File | null) => {
    const newId = await handleSubmitDialogCreate(formData);

    if (!newId) {
      console.log("Create failed");
      return;
    }

    if (file) {
      await handleUploadCreate(newId, file);
    }
    await fetchCardData();
    await fetchTableData();
    await fetchDataExport();
  };

  const handleSubmitQAConfirm = async (formData: any) => {
    const response = await handleUpdateQAConfirm(selectedRow, formData);
    if (response.success) {
      setOpenDialogConfirm(false);

      await fetchTableData();
      setFormData(initialFormState);
      return response.id;
    }
    return null;
  };

  const handleSubmitQAConfirmAndUpload = async (
    formData: any,
    file: File | null
  ) => {
    const newId = await handleSubmitQAConfirm(formData);
    console.log(">>> newId:", newId);

    if (!newId) {
      console.log("Create failed");
      return;
    }

    if (file) {
      await handleUploadConfirm(newId, file);
    }
    return;
  };

  const handleDeleteJob = async (id: string) => {
    const response = await handleDelete(id);
    if (response.success) {
      await fetchTableData();
      await fetchCardData();
      await fetchDataExport();
      return response;
    }
    return null;
  };

  const handleDeleteImage = async (id: string) => {
    // const confirm = await Swal.fire({
    //   icon: "warning",
    //   title: "ยืนยันการลบ",
    //   text: "คุณต้องการลบรูปภาพนี้ใช่หรือไม่?",
    //   showCancelButton: true,
    //   confirmButtonText: "ตกลง",
    //   cancelButtonText: "ยกเลิก",
    //   confirmButtonColor: "#ef4444",
    //   cancelButtonColor: "#9ca3af",
    // });

    // if (!confirm.isConfirmed) return null;
    const response = await DeleteImage(id);
    if (response.success) {
      // setImageUrl("");
      await fetchTableData();
      setSelectedRow(selectedRow);
      return response;
    }
    return null;
  };
  const handleDeleteFile = async (id: string) => {
    const response = await DeleteFile(id);
    if (response.success) {
      await fetchTableData();
      setSelectedRow(selectedRow);
      return response;
    }
    return null;
  };

  return {
    tableData,
    tableDataLoading,
    setTableDataLoading,
    handleOpenTableDialog,
    handleCloseTableDialog,
    openTableDialog,
    selectedRow,

    openDialogRC,
    handleOpenRCDialog,
    handleCloseRCDialog,
    handleSubmitProcRC,

    openDialogESC,
    handleOpenESCDialog,
    handleCloseESCDialog,
    handleSubmitProcESC,

    openDialogConfirm,
    handleOpenConfirmDialog,
    handleCloseConfirmDialog,
    handleSubmitQAConfirm,

    openDialogApproval,
    handleOpenApprovalDialog,
    handleCloseApprovalDialog,
    handleSubmitQAApprv,

    openDialogVerify,
    handleOpenVerifyDialog,
    handleCloseVerifyDialog,
    handleSubmitQAVerify,

    openDialogEdit,
    handleOpenEditDialog,
    handleCloseEditDialog,
    handleSubmitEdit,

    openDialogCreate,
    handleClickCreate,
    handleCloseDialogCreate,
    handleSubmitDialogCreate,

    formData,
    openDialogHRC,
    setOpenDialogHRC,
    handleOpenDialogHCA,
    handleSubmitDialogHCA,
    handleCloseDialogHCA,
    formHCA,
    // handleUpload,
    handleCreateAndUpload,
    handleSubmitQAConfirmAndUpload,
    imageUrl,
    setImageUrl,
    handleDeleteJob,
    dataExport,
    cardData,
    handleStatusClick,
    handleClearStatus,
    viewData,
    handleViewClick,
    openViewDialog,
    setOpenViewDialog,

    handleGetFile,
    handleDeleteImage,
    handleDeleteFile,
  };
};
