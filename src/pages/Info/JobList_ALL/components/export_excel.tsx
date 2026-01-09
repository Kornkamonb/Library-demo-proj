import * as XLSX from "xlsx";
import dayjs from "dayjs"; // Import Day.js

// Function to format date and time using Day.js
// This will be used internally within this file
const formatDateTime = (timestamp: any) => {
  // Example format: YYYY-MM-DD_HH-mm-ss
  // This format is good for filenames as it avoids special characters
  return dayjs(timestamp).format("YYYY-MM-DD_HH-mm-ss");
};

// Function to export data to Excel
export const exportToExcel = (data: any, fileName: any) => {
  // Create a worksheet from your data
  const currentDateTime = formatDateTime(Date.now());
  const ws = XLSX.utils.json_to_sheet(data);

  // Create a new workbook and add the worksheet to it
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1"); // You can change "Sheet1" if needed

  // Generate and download the Excel file
  XLSX.writeFile(wb, `${fileName}_${currentDateTime}.xlsx`);
};
