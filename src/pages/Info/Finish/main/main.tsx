import UseFeature from "../hooks/useFeature";
import TableMui from "../components/DynamicDataGrid";
import { GridColDef } from "@mui/x-data-grid";
import { exportToExcel } from "../components/export_excel";

import dayjs from "dayjs";
import { Box, Typography, Chip } from "@mui/material";

const formatDate = (value?: string) =>
  value ? dayjs(value).format("YYYY-MM-DD") : "—";

const formatDateTime = (value?: string) =>
  value ? dayjs(value).format("YYYY-MM-DD HH:mm") : "—";

const TextWrap = ({ value }: { value: string }) => (
  <Typography variant="body2" sx={{ whiteSpace: "normal", lineHeight: 1.4 }}>
    {value || "—"}
  </Typography>
);

const QAClaimFinishPage = () => {
  const { tableData, tableDataLoading } = UseFeature();

  const pqeClaimColumns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 70,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "fac_site",
      headerName: "Site",
      width: 80,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "area",
      headerName: "Area",
      width: 90,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "product_type",
      headerName: "Type",
      width: 100,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "product_name",
      headerName: "Product",
      minWidth: 160,
      flex: 1,
      headerAlign: "center",
    },

    {
      field: "apn_no",
      headerName: "APN No.",
      minWidth: 140,
      headerAlign: "center",
    },

    {
      field: "car_no",
      headerName: "CAR No.",
      minWidth: 120,
      headerAlign: "center",
    },

    {
      field: "customer",
      headerName: "Customer",
      minWidth: 120,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "defect_item",
      headerName: "Defect Item",
      minWidth: 140,
      headerAlign: "center",
    },

    {
      field: "claim_failure",
      headerName: "Claim Failure",
      minWidth: 160,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => (
        <Box
          sx={{
            bgcolor: "#FFF3CD",
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
            fontWeight: 600,
          }}
        >
          {p.value}
        </Box>
      ),
    },

    {
      field: "inv_lot_claim",
      headerName: "Lot Claim",
      minWidth: 130,
      headerAlign: "center",
    },

    {
      field: "claim_date",
      headerName: "Claim Date",
      minWidth: 130,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDate(p.value),
    },

    {
      field: "rtv_date",
      headerName: "RTV Date",
      minWidth: 130,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDate(p.value),
    },

    {
      field: "pln_finish_date",
      headerName: "Plan Finish",
      minWidth: 140,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDate(p.value),
    },

    /* ===== RC ===== */
    {
      field: "proc_rc",
      headerName: "RC Dept",
      width: 100,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "proc_rc_desc",
      headerName: "RC Description",
      minWidth: 300,
      flex: 2,
      headerAlign: "center",
      renderCell: (p) => <TextWrap value={p.value} />,
    },

    {
      field: "proc_rc_act_ca",
      headerName: "RC Corrective Action",
      minWidth: 320,
      flex: 2,
      headerAlign: "center",
      renderCell: (p) => <TextWrap value={p.value} />,
    },

    {
      field: "proc_rc_act_pa",
      headerName: "RC Preventive Action",
      minWidth: 280,
      flex: 2,
      headerAlign: "center",
      renderCell: (p) => <TextWrap value={p.value} />,
    },

    {
      field: "proc_rc_act_by",
      headerName: "RC Owner",
      minWidth: 120,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "proc_rc_act_apprv",
      headerName: "RC Approver",
      minWidth: 140,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "proc_rc_date",
      headerName: "RC Date",
      minWidth: 150,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDateTime(p.value),
    },

    /* ===== ESC ===== */
    {
      field: "proc_esc",
      headerName: "ESC Dept",
      width: 100,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "proc_esc_desc",
      headerName: "ESC Description",
      minWidth: 300,
      flex: 2,
      headerAlign: "center",
      renderCell: (p) => <TextWrap value={p.value} />,
    },

    {
      field: "proc_esc_act_ca",
      headerName: "ESC Corrective Action",
      minWidth: 280,
      flex: 2,
      headerAlign: "center",
      renderCell: (p) => <TextWrap value={p.value} />,
    },

    {
      field: "proc_esc_act_pa",
      headerName: "ESC Preventive Action",
      minWidth: 280,
      flex: 2,
      headerAlign: "center",
      renderCell: (p) => <TextWrap value={p.value} />,
    },

    {
      field: "proc_esc_act_by",
      headerName: "ESC Owner",
      minWidth: 120,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "proc_esc_act_apprv",
      headerName: "ESC Approver",
      minWidth: 140,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "proc_esc_date",
      headerName: "ESC Date",
      minWidth: 150,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDateTime(p.value),
    },

    /* ===== QA ===== */
    {
      field: "qa_issue_by",
      headerName: "QA Issue By",
      minWidth: 130,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "qa_issue_date",
      headerName: "QA Issue Date",
      minWidth: 150,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDateTime(p.value),
    },

    {
      field: "qa_confirm_by",
      headerName: "QA Confirm By",
      minWidth: 140,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "qa_confirm_date",
      headerName: "QA Confirm Date",
      minWidth: 150,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDateTime(p.value),
    },

    {
      field: "qa_apprv_by",
      headerName: "QA Approve By",
      minWidth: 140,
      align: "center",
      headerAlign: "center",
    },

    {
      field: "qa_apprv_date",
      headerName: "QA Approve Date",
      minWidth: 150,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDateTime(p.value),
    },

    /* ===== Verify ===== */
    {
      field: "verify_ref_doc",
      headerName: "Verify Doc",
      minWidth: 140,
      headerAlign: "center",
    },

    {
      field: "verify_ref_date",
      headerName: "Verify Date",
      minWidth: 150,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => formatDateTime(p.value),
    },

    {
      field: "verify_remark",
      headerName: "Verify Remark",
      minWidth: 200,
      headerAlign: "center",
    },

    /* ===== Status ===== */
    {
      field: "hide_yn",
      headerName: "Hide",
      width: 80,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => (
        <Chip
          label={p.value}
          size="small"
          color={p.value === "Y" ? "error" : "success"}
        />
      ),
    },

    {
      field: "hca_require",
      headerName: "HCA",
      width: 80,
      align: "center",
      headerAlign: "center",
      renderCell: (p) => <Chip label={p.value} size="small" />,
    },
  ];

  return (
    <div className="p-2">
      <div className="flex justify-end items-end md:col-start-3 lg:col-start-6">
        <button
          className={`font-semibold py-2 px-4 mb-2 rounded-lg shadow-md transition duration-300 bg-lime-300 hover:bg-lime-700 text-black hover:text-white
  `}
          onClick={() => exportToExcel(tableData, "Exported_Data")}
        >
          Export Excel File
        </button>
      </div>
      <TableMui
        datas={tableData}
        columns={pqeClaimColumns}
        not_show_Count={false}
        loading={tableDataLoading}
        heightProps={750}
        widthProps="100%"
      />
    </div>
  );
};

export default QAClaimFinishPage;
