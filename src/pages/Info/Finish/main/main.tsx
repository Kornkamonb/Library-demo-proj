import UseFeature from "../hooks/useFeature";
import TableMui from "../components/DynamicDataGrid";
import { GridColDef } from "@mui/x-data-grid";
import dayjs from "dayjs";

const QAClaimFinishPage = () => {
  const { tableData, tableDataLoading } = UseFeature();

  const pqeClaimColumns: GridColDef[] = [
    {
      field: "id",
      headerName: "PQE Job ID",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "car_no",
      headerName: "Car No",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
    },

    {
      field: "product_name",
      headerName: "Product Name",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
    },

    {
      field: "defect_item",
      headerName: "Defect Item",
      minWidth: 180,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "area",
      headerName: "Area",
      minWidth: 120,
      headerAlign: "center",
      align: "center",
    },

    {
      field: "claim_date",
      headerName: "Claim Date",
      minWidth: 120,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <div className="overflow-hidden">
            {dayjs(params.value).format("YYYY-MM-DD")}
          </div>
        );
      },
    },
    {
      field: "sort_yn",
      headerName: "Sort",
      width: 60,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "qa_issue_date",
      headerName: "QA Issue Date",
      minWidth: 170,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <div className="overflow-hidden">
            {dayjs(params.value).format("YYYY-MM-DD HH:mm:ss")}
          </div>
        );
      },
    },

    {
      field: "proc_rc_date",
      headerName: "Proc RC",
      minWidth: 170,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <div className="overflow-hidden">
            {dayjs(params.value).format("YYYY-MM-DD HH:mm:ss")}
          </div>
        );
      },
    },
    {
      field: "proc_esc_date",
      headerName: "Proc ESC",
      minWidth: 170,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <div className="overflow-hidden">
            {dayjs(params.value).format("YYYY-MM-DD HH:mm:ss")}
          </div>
        );
      },
    },

    {
      field: "qa_confirm_date",
      headerName: "QA Confirm",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <div className="overflow-hidden">
            {dayjs(params.value).format("YYYY-MM-DD HH:mm:ss")}
          </div>
        );
      },
    },

    {
      field: "qa_apprv_date",
      headerName: "QA Approve",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <div className="overflow-hidden">
            {dayjs(params.value).format("YYYY-MM-DD HH:mm:ss")}
          </div>
        );
      },
    },

    {
      field: "verify_ref_date",
      headerName: "Verify Ref",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <div className="overflow-hidden">
            {dayjs(params.value).format("YYYY-MM-DD HH:mm:ss")}
          </div>
        );
      },
    },
  ];

  return (
    <div className="p-2">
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
