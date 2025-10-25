import React, { useState } from "react";
import TableMui from "../components/DynamicDataGrid.tsx";
import dayjs from "dayjs";
import { HandleExport } from "../hooks/UseFeature.tsx";
import { GridColDef } from "@mui/x-data-grid";
import DynamicAutocomplete from "../components/DynamicAutocomplete.tsx";

import { handleCreate } from "../funcs/HandleCreate.tsx"; // 👈 API utility
import { handleUpdateRc } from "../funcs/HandleUpdateRc.tsx";
import { handleUpdateEsc } from "../funcs/็HandleUpdateEsc.tsx";
import { handleUpdateQAConfirm } from "../funcs/HandleUpdateQAConfirm.tsx";
import { handleUpdateQAApprove } from "../funcs/HandleUpdateQAApprv.tsx";
import { handleUpdateVerify } from "../funcs/HandleUpdateVerify.tsx";

import { IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import TableDialog from "../components/TableDialog.tsx";
import DialogProcRC from "../components/DialogProcRC.tsx";
import DialogProcEsc from "../components/DialogProcEsc.tsx";
import DialogQAConfirm from "../components/DialogQAConfirm.tsx";
import DialogQAApproval from "../components/DialogQAApprv.tsx";
import DialogQAVerify from "../components/DialogVerify.tsx";
import DialogCreate from "../components/DialogCreate.tsx";

const JobList = () => {
  const {
    tableData,
    openTableDialog,

    tableDataLoading,

    dialogData,

    handleCloseTableDialog,
  } = HandleExport();

  const [openDialogRC, setOpenDialogRC] = useState(false);
  const [openDialogCreate, setOpenDialogCreate] = useState(false);
  const [openDialogESC, setOpenDialogESC] = useState(false);
  const [openDialogConfirm, setOpenDialogConfirm] = useState(false);
  const [openDialogApproval, setOpenDialogApproval] = useState(false);
  const [openDialogVerify, setOpenDialogVerify] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);

  const handleClickCreate = (row: any) => {
    setSelectedRow(row);
    setOpenDialogCreate(true);
  };

  const handleCloseDialogCreate = () => {
    setOpenDialogCreate(false);
  };

  const handleSubmitDialogCreate = async (data: any) => {
    const result = await handleCreate(data);
    if (result.success) {
      handleCloseDialogCreate();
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
  };

  const handleOpenConfirmDialog = (row: any) => {
    setSelectedRow(row);
    setOpenDialogConfirm(true);
  };
  const handleCloseConfirmDialog = () => {
    setOpenDialogConfirm(false);
  };

  const handleSubmitQAConfirm = async (formData: any) => {
    console.log("Form Data from DialogQAApproval:", formData);
    await handleUpdateQAConfirm(selectedRow, formData);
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
  };
  const pqeClaimColumns: GridColDef[] = [
    {
      field: "id",
      headerName: "PQE Job ID",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedValue = <p>A1_QA_Claim_{value}</p>;
          return (
            <span style={{ fontWeight: 500, color: "#1e88e5" }}>
              {formattedValue}
            </span>
          );
        }
      },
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
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD ");
          return (
            <span style={{ fontWeight: 500, color: "#1e88e5" }}>
              {formattedTime}
            </span>
          );
        }
      },
    },
    {
      field: "sort_yn",
      headerName: "Sort",
      minWidth: 50,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "qa_issue_date",
      headerName: "QA Issue Date",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD ");
          return (
            <span style={{ fontWeight: 500, color: "#1e88e5" }}>
              {formattedTime}
            </span>
          );
        }
      },
    },
    {
      field: "proc_rc_date",
      headerName: "Proc RC",
      minWidth: 120,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD HH:mm ");
          return (
            <span style={{ fontWeight: 500, color: "#1e88e5" }}>
              {formattedTime}
            </span>
          );
        } else {
          return (
            <div className="p-1">
              <IconButton
                color="success"
                size="small"
                onClick={() => handleOpenRCDialog(params.row)}
                sx={{
                  backgroundColor: "#e8f5e9",
                  borderRadius: "16px",
                  "&:hover": {
                    backgroundColor: "#c8e6c9",
                  },
                }}
              >
                <AddIcon />
              </IconButton>
            </div>
          );
        }
      },
    },
    {
      field: "proc_esc_date",
      headerName: "Proc ESC",
      minWidth: 120,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD HH:mm ");
          return (
            <span style={{ fontWeight: 500, color: "#1e88e5" }}>
              {formattedTime}
            </span>
          );
        } else {
          return (
            <IconButton
              color="success"
              size="small"
              onClick={() => handleOpenESCDialog(params.row)}
              sx={{
                backgroundColor: "#e8f5e9",
                borderRadius: "16px",
                "&:hover": {
                  backgroundColor: "#c8e6c9",
                },
              }}
            >
              <AddIcon />
            </IconButton>
          );
        }
      },
    },

    {
      field: "qa_confirm_date",
      headerName: "QA Confirm",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD HH:mm");
          return (
            <span style={{ fontWeight: 500, color: "#1e88e5" }}>
              {formattedTime}
            </span>
          );
        } else {
          return (
            <IconButton
              color="success"
              size="small"
              onClick={() => handleOpenConfirmDialog(params.row)}
              sx={{
                backgroundColor: "#e8f5e9",
                borderRadius: "16px",
                "&:hover": {
                  backgroundColor: "#c8e6c9",
                },
              }}
            >
              <AddIcon />
            </IconButton>
          );
        }
      },
    },

    {
      field: "qa_apprv_date",
      headerName: "QA Approve",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD HH:mm");
          return (
            <span style={{ fontWeight: 500, color: "#1e88e5" }}>
              {formattedTime}
            </span>
          );
        } else {
          return (
            <IconButton
              color="success"
              size="small"
              onClick={() => handleOpenApprovalDialog(params.row)}
              sx={{
                backgroundColor: "#e8f5e9",
                borderRadius: "16px",
                "&:hover": {
                  backgroundColor: "#c8e6c9",
                },
              }}
            >
              <AddIcon />
            </IconButton>
          );
        }
      },
    },

    {
      field: "verify_ref_date",
      headerName: "Verify Ref Date",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD HH:mm");
          return (
            <span style={{ fontWeight: 500, color: "#1e88e5" }}>
              {formattedTime}
            </span>
          );
        } else {
          return (
            <IconButton
              color="success"
              size="small"
              onClick={() => handleOpenVerifyDialog(params.row)}
              sx={{
                backgroundColor: "#e8f5e9",
                borderRadius: "16px",
                "&:hover": {
                  backgroundColor: "#c8e6c9",
                },
              }}
            >
              <AddIcon />
            </IconButton>
          );
        }
      },
    },
  ];

  return (
    <>
      <div className="p-6 space-y-4">
        {/* <div className="grid md:grid-cols-4 lg:grid-cols-8 gap-2">
          <div className="col-span-1 flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Select Lot
            </label>
            <DynamicAutocomplete
              options={lotOptions}
              value={selectedLot}
              onChange={(val) => setSelectedLot(val)}
              optionKey="lot_no"
              label="Lot Number"
              placeholder="เลือก Lot"
            />
          </div>
          <div className="col-span-2 flex flex-col">
            <SummaryCountCard data={sumCardData} />
          </div>

          <div className="col-start-8 flex justify-end items-end">
            <button
              className="bg-lime-300 hover:bg-lime-700 hover:text-white text-black font-semibold py-2 px-8 rounded-xl shadow-md transition duration-300"
              onClick={handleOpenTableDialog}
            >
              View 1 Week Output
            </button>
          </div>
        </div> */}
        <button
          onClick={(row) => {
            handleClickCreate(row);
          }}
          className="
            flex items-center justify-center gap-2
            px-4 py-2
            bg-green-400 hover:bg-green-600
            text-black font-semibold
            cursor-pointer
            rounded-full shadow-md
            transition-all duration-300
            hover:scale-105 hover:shadow-lg hover:text-white
            focus:outline-none focus:ring-2 focus:ring-green-300
          "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          Create
        </button>
        <TableMui
          datas={tableData}
          columns={pqeClaimColumns}
          not_show_Count={false}
          loading={tableDataLoading}
          heightProps={750}
          widthProps="100%"
        />
        {selectedRow && (
          <DialogProcRC
            open={openDialogRC}
            onClose={handleCloseRCDialog}
            onSubmit={handleSubmitProcRC}
            defaultData={selectedRow}
          />
        )}
        {selectedRow && (
          <DialogProcEsc
            open={openDialogESC}
            onClose={handleCloseESCDialog}
            onSubmit={handleSubmitProcESC}
            defaultData={selectedRow}
          />
        )}
        {selectedRow && (
          <DialogQAConfirm
            open={openDialogConfirm}
            onClose={handleCloseConfirmDialog}
            onSubmit={handleSubmitQAConfirm}
            defaultData={selectedRow}
          />
        )}
        {selectedRow && (
          <DialogQAApproval
            open={openDialogApproval}
            onClose={handleCloseApprovalDialog}
            onSubmit={handleSubmitQAApprv}
            defaultData={selectedRow}
          />
        )}
        {selectedRow && (
          <DialogCreate
            open={openDialogCreate}
            onClose={handleCloseDialogCreate}
            onSubmit={handleSubmitDialogCreate}
            defaultData={selectedRow}
          />
        )}
        {selectedRow && (
          <DialogQAVerify
            open={openDialogVerify}
            onClose={handleCloseVerifyDialog}
            onSubmit={handleSubmitQAVerify}
            defaultData={selectedRow}
          />
        )}
        <TableDialog
          open={openTableDialog}
          onClose={handleCloseTableDialog}
          itemCode={""}
          tableData={dialogData}
          maxWidth="lg" // sm, md, lg, xl
        />
      </div>
    </>
  );
};

export default JobList;
