import React, { useState } from "react";
import TableMUIX from "../components/TableDataMUI.tsx";
import dayjs from "dayjs";
import { HandleExport } from "../hooks/HandleExport.tsx";
import { GridColDef } from "@mui/x-data-grid";
import DynamicAutocomplete from "../components/DynamicAutocomplete.tsx";
import PlanJobDialog from "../components/PlanJobDialog.tsx"; // 👈 Dialog
import { handlePlanJob } from "../funcs/HandlePlanJob.tsx"; // 👈 API utility
import FinishDialog from "../components/FinishDialog.tsx"; // 👈 Dialog
import { handleFinish } from "../funcs/HandleFinish.tsx"; // 👈 API utility
import TableDialog from "../components/TableDialog.tsx";
import SummaryCountCard from "../components/SumCardUI.tsx";

const JobList = () => {
  const {
    tableData,
    openTableDialog,
    selectedLot,
    setSelectedLot,
    tableDataLoading,
    lotOptions,
    dialogData,
    sumCardData,
    handleOpenTableDialog,
    handleCloseTableDialog,
  } = HandleExport();

  // 🔹 state สำหรับ Joblist dialog
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  // 🔹 state สำหรับ dialog

  const handleOpenDialog = (row: any) => {
    setSelectedRow(row);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  const handleSubmitDialog = async (row: any, value: string) => {
    await handlePlanJob(row, value); // ✅ call API
    // 👉 สามารถ refresh tableData ได้ถ้าต้องการ เช่น fetchTableData()
  };

  // 🔹 state สำหรับ Finish dialog
  const [openFinishDialog, setOpenFinishDialog] = useState(false);
  const [selectedFinishRow, setSelectedFinishRow] = useState<any>(null);

  const handleOpenFinishDialog = (row: any) => {
    setSelectedFinishRow(row);
    setOpenFinishDialog(true);
  };

  const handleCloseFinishDialog = () => setOpenFinishDialog(false);

  const handleSubmitFinishDialog = async (row: any, value: string) => {
    await handleFinish(row, value); // ✅ call API
    // 👉 สามารถ refresh tableData ได้ถ้าต้องการ เช่น fetchTableData()
  };

  const columns: GridColDef[] = [
    {
      field: "product_name",
      headerName: "Product Name",
      width: 150,
      headerAlign: "center",
    },
    {
      field: "lot_no",
      headerName: "Lot No",
      width: 120,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "process",
      headerName: "Process",
      width: 100,
      align: "center",
      headerAlign: "center",
    },
    // {
    //   field: "proc_group",
    //   headerName: "Proc Group",
    //   width: 120,
    // },
    {
      field: "scan_date",
      headerName: "Scan Date",
      width: 160,
      align: "center",
      headerAlign: "center",
      renderCell: (params) =>
        params.value ? (
          dayjs(params.value).format("YYYY-MM-DD HH:mm")
        ) : (
          <span style={{ color: "gray" }}>-</span>
        ),
    },
    // {
    //   field: "create_date",
    //   headerName: "Create Date",
    //   width: 160,
    //   renderCell: (params) =>
    //     params.value ? (
    //       dayjs(params.value).format("YYYY-MM-DD HH:mm")
    //     ) : (
    //       <span style={{ color: "gray" }}>-</span>
    //     ),
    // },
    // {
    //   field: "update_date",
    //   headerName: "Update Date",
    //   width: 160,
    //   renderCell: (params) =>
    //     params.value ? (
    //       dayjs(params.value).format("YYYY-MM-DD HH:mm")
    //     ) : (
    //       <span style={{ color: "gray" }}>-</span>
    //     ),
    // },
    {
      field: "sent_time_fmt",
      headerName: "Sent Time",
      width: 180,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => {
        const value = params.value;
        const formattedTime = value
          ? dayjs(value).format("YYYY-MM-DD HH:mm")
          : "-";
        return (
          <span style={{ fontWeight: 500, color: "#1e88e5" }}>
            {formattedTime}
          </span>
        );
      },
    },
    {
      field: "plan_job",
      headerName: "Block Qty",
      width: 200,
      align: "center",
      headerAlign: "center",
      renderCell: (params: any) => {
        const row = params.row;
        const value = params.value; // ค่าของ plan_job
        const isDisabled = false; // เงื่อนไข disable เพิ่มเองได้

        // 🔑 ถ้ามีค่าแล้ว แสดง text แทนปุ่ม
        if (value) {
          return (
            <div className="flex items-center justify-center w-full p-2">
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium shadow-sm">
                {value}
              </span>
            </div>
          );
        }

        return (
          <div className="flex items-center justify-center w-full p-2">
            <button
              onClick={() => !isDisabled && handleOpenDialog(row)}
              disabled={isDisabled}
              className={`
                flex items-center justify-center gap-2
                px-3 py-1.5 rounded-full shadow-md transition-all duration-300
                ${
                  isDisabled
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-200 hover:bg-blue-600 text-black hover:text-white hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                }
              `}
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
            </button>
          </div>
        );
      },
    },

    {
      field: "plan_time",
      headerName: "Plan Time",
      width: 160,
      align: "center",
      headerAlign: "center",
      renderCell: (params) =>
        params.value ? (
          dayjs(params.value).format("YYYY-MM-DD HH:mm")
        ) : (
          <span style={{ color: "gray" }}>-</span>
        ),
    },
    {
      field: "finish_job",
      headerName: "Finish Job",
      align: "center",
      headerAlign: "center",
      width: 200,
      renderCell: (params: any) => {
        const row = params.row;
        const value = params.value;

        // ถ้ามีค่า finish_job แล้ว → แสดงข้อความแทนปุ่ม
        if (value) {
          return (
            <div className="flex items-center justify-center w-full p-2">
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium shadow-sm">
                {value}
              </span>
            </div>
          );
        }

        // ถ้า plan_time ไม่มีค่า → ปุ่มจะ disable และมี tooltip
        const isDisabled = !row.plan_time;
        const tooltip = isDisabled
          ? "กรุณากด Block Qty ก่อน"
          : "เพิ่ม Finish Job";

        return (
          <div className="flex items-center justify-center w-full p-2">
            <button
              onClick={() => !isDisabled && handleOpenFinishDialog(row)}
              disabled={isDisabled}
              title={tooltip}
              className={`
                flex items-center justify-center gap-2
                px-3 py-1.5 rounded-full shadow-md transition-all duration-300
                ${
                  isDisabled
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-200 hover:bg-blue-600 text-black hover:text-white hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                }
              `}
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
            </button>
          </div>
        );
      },
    },

    // {
    //   field: "finish_time",
    //   headerName: "Finish Time",
    //   width: 160,
    //   renderCell: (params) =>
    //     params.value ? (
    //       dayjs(params.value).format("YYYY-MM-DD HH:mm")
    //     ) : (
    //       <span style={{ color: "gray" }}>-</span>
    //     ),
    // },
  ];

  return (
    <>
      <div className="p-4 space-y-4">
        <div className="grid md:grid-cols-4 lg:grid-cols-8 gap-2">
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
        </div>

        <TableMUIX
          datas={tableData}
          columns={columns}
          not_show_Count={false}
          loading={tableDataLoading}
          heightProps={730}
          widthProps="100%"
        />

        {/* 🔹 ใช้ Dialog */}
        <PlanJobDialog
          open={openDialog}
          onClose={handleCloseDialog}
          onSubmit={handleSubmitDialog}
          rowData={selectedRow}
        />

        <FinishDialog
          open={openFinishDialog}
          onClose={handleCloseFinishDialog}
          onSubmit={handleSubmitFinishDialog}
          rowData={selectedFinishRow}
        />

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
