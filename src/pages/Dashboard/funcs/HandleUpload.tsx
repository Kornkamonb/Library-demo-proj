import React from "react";
import { Button, Typography } from "@mui/material";
import axios from "axios";
import { enqueueSnackbar } from "notistack";

interface FileUploadFieldProps {
  label?: string;
  taskId: string | number;
  onUploadSuccess?: (fileName: string) => void;
  fetchDataReqRecord?: () => void;
}

const HandleUpload: React.FC<FileUploadFieldProps> = ({
  label = "Attach File",
  taskId,
  onUploadSuccess,
  fetchDataReqRecord,
}) => {
  const handleAttachFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!event.target.files?.length) return;

    const file = event.target.files[0];

    // ยืนยันก่อนอัปโหลด
    const confirmUpload = window.confirm(
      `Are you sure you want to upload this file for JOB ID: ${taskId}?`
    );
    if (!confirmUpload) return;

    // จำกัดขนาดไฟล์ 2MB
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      enqueueSnackbar("File size exceeds 2 MB. Please upload a smaller file.", {
        variant: "error",
      });
      return;
    }

    const timestamp = Date.now();
    const fileName = `${timestamp}_${file.name}`;

    const formData = new FormData();
    formData.append("file", file, fileName);
    formData.append("taskId", taskId.toString());

    try {
      const apiUrl = `${import.meta.env.VITE_IP_API_UPLOAD}${
        import.meta.env.VITE_PATHUPLOAD
      }`;

      const response = await axios.post(apiUrl, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 201) {
        enqueueSnackbar("File uploaded successfully.", { variant: "success" });
        if (onUploadSuccess) onUploadSuccess(fileName);
      } else {
        enqueueSnackbar("Error uploading file. Please try again.", {
          variant: "error",
        });
      }

      console.log("Upload response:", response.data);
    } catch (error) {
      console.error("Error uploading or updating file:", error);
      enqueueSnackbar("Error uploading or updating file.", {
        variant: "error",
      });
    } finally {
      if (fetchDataReqRecord) fetchDataReqRecord();
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <Typography sx={{ fontWeight: 600, color: "primary.main" }}>
        {label}
      </Typography>
      <Button variant="outlined" component="label" size="small">
        Choose File
        <input type="file" hidden onChange={handleAttachFile} />
      </Button>
    </div>
  );
};

export default HandleUpload;
