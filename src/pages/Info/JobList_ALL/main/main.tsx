import TableMui from "../components/DynamicDataGrid.tsx";
import dayjs from "dayjs";
import { IconButton, Typography } from "@mui/material";
import CardStatus from "../components/cardUI.tsx";
import { UseFeature } from "../hooks/UseFeature.tsx";
import { GridColDef } from "@mui/x-data-grid";
import { exportToExcel } from "../components/export_excel";
import AddIcon from "@mui/icons-material/Add";
import DialogProcRC from "../components/DialogProcRC.tsx";
import DialogProcEsc from "../components/DialogProcEsc.tsx";
import DialogQAConfirm from "../components/DialogQAConfirm.tsx";
import DialogQAApproval from "../components/DialogQAApprv.tsx";
import DialogQAVerify from "../components/DialogVerify.tsx";
import DialogCreate from "../components/DialogCreate.tsx";
import DialogHCAReport from "../components/DialogHCA.tsx";
import DialogEdit from "../components/DialogEdit";
import CarDetailDialog from "../components/dialogView.tsx";

const JobList = () => {
  const {
    tableData,
    tableDataLoading,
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
    handleSubmitQAConfirmAndUpload,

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
    // handleSubmitDialogCreate,
    formData,
    openDialogHRC,
    handleOpenDialogHCA,
    handleCloseDialogHCA,
    // handleUpload,
    handleCreateAndUpload,
    formHCA,
    imageUrl,

    handleDeleteJob,
    cardData,
    handleStatusClick,
    handleClearStatus,
    dataExport,
    viewData,
    handleViewClick,

    openViewDialog,
    setOpenViewDialog,

    handleGetFile,
    handleDeleteImage,
    handleDeleteFile,
  } = UseFeature();

  const pqeClaimColumns: GridColDef[] = [
    {
      field: "delete",
      headerName: "Delete",
      width: 80,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => (
        <div className="flex items-center justify-center">
          <button
            onClick={() => handleDeleteJob(params.row.id)}
            className="
            flex items-center justify-center gap-2
            px-3 py-1.5 
            bg-red-400 hover:bg-red-600 
            text-black font-semibold
            cursor-pointer
            rounded-full shadow-md
            transition-all duration-300
            hover:scale-105 hover:shadow-lg hover:text-white
            focus:outline-none focus:ring-2 focus:ring-red-300
          "
          >
            {/* ถังขยะ icon (Heroicons) */}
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
                d="M6 7h12M9 7V4h6v3m-7 4v7m4-7v7m4-7v7M4 7h16"
              />
            </svg>
          </button>
        </div>
      ),
    },
    {
      field: "view",
      headerName: "View",
      width: 80,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => (
        <div className="flex items-center justify-center ">
          <button
            onClick={() => handleViewClick(params.row)}
            className="
            flex items-center justify-center gap-2
            p-0.5 px-1
            bg-lime-300 hover:bg-lime-600 
            text-black font-semibold
            cursor-pointer
            rounded-full shadow-md
            transition-all duration-300
            hover:scale-105 hover:shadow-lg hover:text-white
            focus:outline-none focus:ring-2 focus:ring-lime-300
          "
          >
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 text-black hover:text-white"
            >
              <path
                d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
          </button>
        </div>
      ),
    },

    {
      field: "id",
      headerName: "PQE Job ID",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;
        const Fac = params.row.fac_site;

        if (value) {
          const formattedValue = (
            <p>
              {Fac}_QA_Claim_{value}
            </p>
          );
          return (
            <span style={{ fontWeight: 500, color: "#0734FF" }}>
              {formattedValue}
            </span>
          );
        }
      },
    },

    {
      field: "status",
      headerName: "Status",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        const status = params.value;

        if (status?.toLowerCase() === "finish") {
          return (
            <span className="px-2 py-1 text-sm font-semibold text-green-800 bg-green-100 rounded-full">
              Finish
            </span>
          );
        }

        if (status?.toLowerCase() === "ongoing") {
          return (
            <span className="px-2 py-1 text-sm font-semibold text-orange-600 bg-orange-100 rounded-full">
              Ongoing
            </span>
          );
        }

        if (status?.toLowerCase() === "delay") {
          return (
            <span className="px-2 py-1 text-sm font-semibold text-purple-600 bg-purple-100 rounded-full">
              Delay
            </span>
          );
        }
        return <span>-</span>;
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
            <span style={{ fontWeight: 500, color: "#0734FF" }}>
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
      field: "qa_issue_by",
      headerName: "QA DRI",
      minWidth: 120,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "qa_issue_date",
      headerName: "QA Issue Date",
      minWidth: 160,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;
        const formattedDate = value ? dayjs(value).format("YYYY-MM-DD") : "—";

        return (
          <IconButton
            aria-label="edit"
            size="small"
            onClick={() => handleOpenEditDialog(params.row)}
            sx={{
              width: 120,

              borderRadius: 8,
              background: "rgba(39, 161, 245, 0.51)",
              transition: "all 0.25s ease",

              "&:hover": {
                background: "#075995",
                transform: "scale(1.1)",
              },

              "&:active": {
                background: "#075995",
              },
            }}
          >
            <Typography
              sx={{
                fontSize: "0.9rem", // ✔ ขนาดกำลังดีใน DataGrid
                fontWeight: 500, // ✔ ชัด อ่านง่าย
                letterSpacing: "0.4px", // ✔ วันที่ดูเป็นระเบียบ
                color: "#000",

                lineHeight: 1,
                userSelect: "none",
                "&:hover": {
                  color: "#fff",
                },
                "&:focus, &:focus-visible": {
                  transform: "scale(1.03)",
                },
              }}
            >
              {formattedDate}
            </Typography>
          </IconButton>
        );
      },
    },

    {
      field: "proc_rc_date",
      headerName: "Proc RC",
      minWidth: 140,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD");
          return (
            <div className="p-1">
              <IconButton
                color="success"
                size="small"
                onClick={() => handleOpenRCDialog(params.row)}
                sx={{
                  width: 120,
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(39, 161, 245, 0.51)",
                  border: "rgba(39, 161, 245, 0.51)",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  padding: 0.5,
                  "&:hover": {
                    background: "#075995",
                    color: "#fff",
                    transform: "scale(1.1)",
                  },

                  "&:active": {
                    background: "#075995", // 👈 สำคัญ
                  },

                  "&:focus": {
                    background: "rgba(39, 161, 245, 0.51)",
                  },

                  "&:focus-visible": {
                    outline: "none",
                    background: "rgba(39, 161, 245, 0.51)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.9rem", // ✔ ขนาดกำลังดีใน DataGrid
                    fontWeight: 500, // ✔ ชัด อ่านง่าย
                    letterSpacing: "0.4px", // ✔ วันที่ดูเป็นระเบียบ
                    color: "#000",

                    lineHeight: 1,
                    userSelect: "none",
                    "&:hover": {
                      color: "#fff",
                    },
                  }}
                >
                  {formattedTime}
                </Typography>
              </IconButton>
            </div>
          );
        } else {
          return (
            <div className="p-1">
              <IconButton
                color="success"
                size="small"
                onClick={() => handleOpenRCDialog(params.row)}
                sx={{
                  backgroundColor: "#E2E2E2",
                  borderRadius: "16px",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    backgroundColor: "#BDBDBD",
                    transform: "scale(1.2)",
                  },
                }}
              >
                <AddIcon
                  sx={{
                    fontSize: 16,
                  }}
                />
              </IconButton>
            </div>
          );
        }
      },
    },
    {
      field: "proc_esc_date",
      headerName: "Proc ESC",
      minWidth: 140,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;
        const isRcNull = !params.row.proc_rc_date;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD");
          return (
            <div className="p-1">
              <IconButton
                color="success"
                size="small"
                onClick={() => handleOpenESCDialog(params.row)}
                sx={{
                  width: 120,
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(39, 161, 245, 0.51)",
                  border: "rgba(39, 161, 245, 0.51)",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  padding: 0.5,
                  "&:hover": {
                    background: "#075995",
                    color: "#fff",
                    transform: "scale(1.1)",
                  },

                  "&:active": {
                    background: "#075995", // 👈 สำคัญ
                  },

                  "&:focus": {
                    background: "rgba(39, 161, 245, 0.51)",
                  },

                  "&:focus-visible": {
                    outline: "none",
                    background: "rgba(39, 161, 245, 0.51)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.9rem", // ✔ ขนาดกำลังดีใน DataGrid
                    fontWeight: 500, // ✔ ชัด อ่านง่าย
                    letterSpacing: "0.4px", // ✔ วันที่ดูเป็นระเบียบ
                    color: "#000",
                    lineHeight: 1,
                    userSelect: "none",
                    "&:hover": {
                      color: "#fff",
                    },
                  }}
                >
                  {formattedTime}
                </Typography>
              </IconButton>
            </div>
          );
        } else {
          return (
            <IconButton
              size="small"
              onClick={() => {
                if (isRcNull) return;
                handleOpenESCDialog(params.row);
              }}
              sx={{
                backgroundColor: isRcNull ? "#E2E2E2" : "#E2E2E2",
                borderRadius: "16px",
                color: isRcNull ? "#9E9E9E" : "success.main",
                cursor: isRcNull ? "not-allowed" : "pointer",
                transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                pointerEvents: "auto",
                "&:hover": {
                  backgroundColor: isRcNull ? "#E2E2E2" : "#BDBDBD",
                  transform: isRcNull ? "scale(1.0)" : "scale(1.2)",
                },
              }}
            >
              <AddIcon
                sx={{
                  fontSize: 16,
                  color: isRcNull ? "#9E9E9E" : "base",
                }}
              />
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
        const isEscNull = !params.row.proc_esc_date;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD");
          return (
            <div className="p-1">
              <IconButton
                color="success"
                size="small"
                onClick={() => handleOpenConfirmDialog(params.row)}
                sx={{
                  width: 120,
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(39, 161, 245, 0.51)",
                  border: "rgba(39, 161, 245, 0.51)",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  padding: 0.5,
                  "&:hover": {
                    background: "#075995",
                    color: "#fff",
                    transform: "scale(1.1)",
                  },

                  "&:active": {
                    background: "#075995", // 👈 สำคัญ
                  },

                  "&:focus": {
                    background: "rgba(39, 161, 245, 0.51)",
                  },

                  "&:focus-visible": {
                    outline: "none",
                    background: "rgba(39, 161, 245, 0.51)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.9rem", // ✔ ขนาดกำลังดีใน DataGrid
                    fontWeight: 500, // ✔ ชัด อ่านง่าย
                    letterSpacing: "0.4px", // ✔ วันที่ดูเป็นระเบียบ
                    color: "#000",

                    lineHeight: 1,
                    userSelect: "none",
                    "&:hover": {
                      color: "#fff",
                    },
                  }}
                >
                  {formattedTime}
                </Typography>
              </IconButton>
            </div>
          );
        } else {
          return (
            <IconButton
              size="small"
              onClick={() => {
                if (isEscNull) return;
                handleOpenConfirmDialog(params.row);
              }}
              sx={{
                backgroundColor: isEscNull ? "#E2E2E2" : "#E2E2E2",
                borderRadius: "16px",
                color: isEscNull ? "#9E9E9E" : "success.main",
                cursor: isEscNull ? "not-allowed" : "pointer",
                transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                pointerEvents: "auto",
                "&:hover": {
                  backgroundColor: isEscNull ? "#E2E2E2" : "#BDBDBD",
                  transform: isEscNull ? "scale(1.0)" : "scale(1.2)",
                },
              }}
            >
              <AddIcon
                sx={{
                  fontSize: 16,
                  color: isEscNull ? "#9E9E9E" : "base",
                }}
              />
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
        const isQAconfirmNull = !params.row.qa_confirm_date;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD");

          return (
            <div className="p-1">
              <IconButton
                color="success"
                size="small"
                onClick={() => handleOpenApprovalDialog(params.row)}
                sx={{
                  width: 120,
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(39, 161, 245, 0.51)",
                  border: "rgba(39, 161, 245, 0.51)",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  padding: 0.5,
                  "&:hover": {
                    background: "#075995",
                    color: "#fff",
                    transform: "scale(1.1)",
                  },

                  "&:active": {
                    background: "#075995", // 👈 สำคัญ
                  },

                  "&:focus": {
                    background: "rgba(39, 161, 245, 0.51)",
                  },

                  "&:focus-visible": {
                    outline: "none",
                    background: "rgba(39, 161, 245, 0.51)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.9rem", // ✔ ขนาดกำลังดีใน DataGrid
                    fontWeight: 500, // ✔ ชัด อ่านง่าย
                    letterSpacing: "0.4px", // ✔ วันที่ดูเป็นระเบียบ
                    color: "#000",

                    lineHeight: 1,
                    userSelect: "none",
                    "&:hover": {
                      color: "#fff",
                    },
                  }}
                >
                  {formattedTime}
                </Typography>
              </IconButton>
            </div>
          );
        } else {
          return (
            <IconButton
              size="small"
              onClick={() => {
                if (isQAconfirmNull) return;
                handleOpenApprovalDialog(params.row);
              }}
              sx={{
                backgroundColor: isQAconfirmNull ? "#E2E2E2" : "#E2E2E2",
                borderRadius: "16px",
                color: isQAconfirmNull ? "#9E9E9E" : "success.main",
                cursor: isQAconfirmNull ? "not-allowed" : "pointer",
                transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                pointerEvents: "auto",
                "&:hover": {
                  backgroundColor: isQAconfirmNull ? "#E2E2E2" : "#BDBDBD",
                  transform: isQAconfirmNull ? "scale(1.0)" : "scale(1.2)",
                },
              }}
            >
              <AddIcon
                sx={{
                  fontSize: 16,
                  color: isQAconfirmNull ? "#9E9E9E" : "base",
                }}
              />
            </IconButton>
          );
        }
      },
    },

    {
      field: "verify_ref_date",
      headerName: "Verify Ref",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => {
        const value = params.value;
        const isQAApprNull = !params.row.qa_apprv_date;

        if (value) {
          const formattedTime = dayjs(value).format("YYYY-MM-DD");
          return (
            <div className="p-1">
              <IconButton
                color="success"
                size="small"
                onClick={() => handleOpenVerifyDialog(params.row)}
                sx={{
                  width: 120,
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(39, 161, 245, 0.51)",
                  border: "rgba(39, 161, 245, 0.51)",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  padding: 0.5,
                  "&:hover": {
                    background: "#075995",
                    color: "#fff",
                    transform: "scale(1.1)",
                  },

                  "&:active": {
                    background: "#075995", // 👈 สำคัญ
                  },

                  "&:focus": {
                    background: "rgba(39, 161, 245, 0.51)",
                  },

                  "&:focus-visible": {
                    outline: "none",
                    background: "rgba(39, 161, 245, 0.51)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.9rem", // ✔ ขนาดกำลังดีใน DataGrid
                    fontWeight: 500, // ✔ ชัด อ่านง่าย
                    letterSpacing: "0.4px", // ✔ วันที่ดูเป็นระเบียบ
                    color: "#000",

                    lineHeight: 1,
                    userSelect: "none",
                    "&:hover": {
                      color: "#fff",
                    },
                  }}
                >
                  {formattedTime}
                </Typography>
              </IconButton>
            </div>
          );
        } else {
          return (
            <IconButton
              size="small"
              onClick={() => {
                if (isQAApprNull) return;
                handleOpenVerifyDialog(params.row);
              }}
              sx={{
                backgroundColor: isQAApprNull ? "#E2E2E2" : "#E2E2E2",
                borderRadius: "16px",
                color: isQAApprNull ? "#9E9E9E" : "success.main",
                cursor: isQAApprNull ? "not-allowed" : "pointer",
                transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                pointerEvents: "auto",
                "&:hover": {
                  backgroundColor: isQAApprNull ? "#E2E2E2" : "#BDBDBD",
                  transform: isQAApprNull ? "scale(1.0)" : "scale(1.2)",
                },
              }}
            >
              <AddIcon
                sx={{
                  fontSize: 16,
                  color: isQAApprNull ? "#9E9E9E" : "base",
                }}
              />
            </IconButton>
          );
        }
      },
    },
  ];

  return (
    <>
      <div className="p-6 space-y-2">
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
        <div className="flex items-center justify-between gap-4">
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

          <div className="flex items-center justify-center gap-2">
            <CardStatus cardData={cardData} onStatusClick={handleStatusClick} />{" "}
            <button
              onClick={handleClearStatus}
              className="
            flex items-center justify-center gap-2
            px-4 py-2
            bg-sky-300 hover:bg-sky-600
            text-black font-semibold
            cursor-pointer
            rounded-full shadow-md
            transition-all duration-300
            hover:scale-105 hover:shadow-lg hover:text-white
            focus:outline-none focus:ring-2 focus:ring-sky-300
          "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 1 1-3-6.7" />
                <polyline points="21 3 21 9 15 9" />
              </svg>
            </button>
          </div>
          <div className="flex items-end justify-end">
            <button
              className={`cursor-pointer font-semibold py-1 px-4 mb-2 rounded-lg shadow-md transition duration-300 bg-lime-300 hover:bg-lime-700 text-black hover:text-white
          `}
              onClick={() => exportToExcel(dataExport, "Exported_Data")}
            >
              Export Excel File
            </button>
          </div>
        </div>

        <TableMui
          datas={tableData}
          columns={pqeClaimColumns}
          not_show_Count={false}
          loading={tableDataLoading}
          heightProps={700}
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
            onSubmit={handleSubmitQAConfirmAndUpload}
            handleGetFile={handleGetFile}
            handleDeleteFile={handleDeleteFile}
            defaultData={selectedRow}
          />
        )}
        {selectedRow && (
          <DialogQAApproval
            open={openDialogApproval}
            onClose={handleCloseApprovalDialog}
            onSubmit={handleSubmitQAApprv}
            defaultData={selectedRow}
            row={selectedRow}
            handleOpenDialogHCA={handleOpenDialogHCA}
          />
        )}
        {selectedRow && (
          <DialogCreate
            open={openDialogCreate}
            onClose={handleCloseDialogCreate}
            onSubmit={handleCreateAndUpload}
            defaultData={formData}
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
        {selectedRow && (
          <DialogEdit
            open={openDialogEdit}
            onClose={handleCloseEditDialog}
            onSubmit={handleSubmitEdit}
            defaultData={selectedRow}
            handleDeleteImage={handleDeleteImage}
            image={imageUrl}
          />
        )}
        <DialogHCAReport
          open={openDialogHRC}
          onClose={handleCloseDialogHCA}
          formData={formHCA}
          selectedRow={selectedRow}
        />
        {viewData && (
          <CarDetailDialog
            open={openViewDialog}
            onClose={() => setOpenViewDialog(false)}
            data={viewData} // object จาก API ที่คุณส่งมา
            image={imageUrl}
            handleGetFile={handleGetFile}
            // setImageUrl={setImageUrl}
          />
        )}
      </div>
    </>
  );
};

export default JobList;
