import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
  Box,
  Paper,
  Chip,
} from "@mui/material";

interface QAConfirmData {
  id: string;
  qa_confirm_by: string;
  qa_8d_report_att: string;
  qa_confirm_remark: string;
}

interface QAConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAConfirmData, file: File | null) => void;
  handleGetFile: (fileName: string | null) => void;
  handleDeleteFile: (id: string) => void;
  defaultData?: Partial<QAConfirmData>;
}

const DialogQAConfirm: React.FC<QAConfirmDialogProps> = ({
  open,
  onClose,
  onSubmit,
  handleGetFile,
  handleDeleteFile,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAConfirmData>({
    id: defaultData.id || "",
    qa_confirm_by: defaultData.qa_confirm_by || "",
    qa_8d_report_att: defaultData.qa_8d_report_att || "",
    qa_confirm_remark: defaultData.qa_confirm_remark || "",
  });

  // 🧠 useEffect: อัปเดต formData ทุกครั้งที่ defaultData เปลี่ยน
  useEffect(() => {
    setFormData({
      id: defaultData.id || "",
      qa_confirm_by: defaultData.qa_confirm_by || "",
      qa_8d_report_att: defaultData.qa_8d_report_att || "",
      qa_confirm_remark: defaultData.qa_confirm_remark || "",
    });
  }, [defaultData]);

  const handleChange =
    (field: keyof QAConfirmData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  const handleSubmit = () => {
    onSubmit(formData, selectedFile);
    onClose();
  };
  const maxSize = "10MB";
  const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 1.5,
      backgroundColor: "#fafbff", // สีพื้นหลัง
      "& .MuiOutlinedInput-input": {
        color: "#000", // สีข้อความ
      },
      "&:hover fieldset": {
        borderColor: "#949393",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#949393",
        borderWidth: 2,
      },
    },
    "& .MuiInputLabel-root": {
      color: "#69746A", // สี label ปกติ
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#949393", // สี label เวลาสนใจ (focused)
    },
  };

  return (
    <Dialog
      open={open}
      onClose={(_, reason) => {
        if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
          onClose();
        }
      }}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: "36px", // 👈 มุมโค้งใหญ่ชัดเจน
            overflow: "hidden", // 👈 บังคับให้เนื้อหาข้างในไม่ล้นมุม
            backgroundColor: "#fff",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
          },
        },
        backdrop: {
          sx: {
            backgroundColor: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(3px)",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          background: "linear-gradient(60deg,  #6D1112  20%, #6D1112 80%)",
          color: "white",
          py: 2.5,
          fontSize: "1.25rem",
          fontWeight: 600,
          letterSpacing: "0.5px",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Box
          component="span"
          sx={{
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            px: 1.5,
            py: 0.5,
            borderRadius: 1.5,
            fontSize: "0.9rem",
            fontWeight: 700,
          }}
        >
          ✅
        </Box>
        Job ID : A1_QA_Claim_{formData.id || "-"}
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          px: 2,
          py: 2,
          backgroundColor: "#f8f9fa",
        }}
      >
        <Box
          component={Paper}
          elevation={0}
          sx={{
            p: 2,
            borderRadius: 2,
            border: "1px solid #e0e7ff",
            backgroundColor: "white",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="md:col-span-2">
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,

                  color: "#6D1112",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                👤 Confirm By :
              </Typography>
            </div>

            <TextField
              fullWidth
              margin="normal"
              label="QA Confirm By"
              value={formData.qa_confirm_by}
              onChange={handleChange("qa_confirm_by")}
              sx={textFieldStyles}
            />
          </div>

          {/* 8D Report Attach */}
          <div className="col-span-2">
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                mb: 1,
                color: "#6D1112",
                fontSize: "0.95rem",
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                flexWrap: "wrap",
                mt: 2,
              }}
            >
              📎 8D report attach
              <Chip
                label={`size < ${maxSize}`}
                size="small"
                sx={{
                  backgroundColor: "#fef3c7",
                  color: "#92400e",
                  fontWeight: 600,
                  fontSize: "0.7rem",
                  height: "20px",
                }}
              />
            </Typography>
            {/* <TextField
                fullWidth
                margin="normal"
                label="8D Report Attach"
                value={formData.qa_8d_report_att}
                onChange={handleChange("qa_8d_report_att")}
                sx={textFieldStyles}
              /> */}
            <div className="grid grid-cols-1  gap-2">
              <div className="col-span-1 ">
                <div className=" gap-2">
                  {!formData.qa_8d_report_att ? (
                    <div className="flex justify-start gap-2 ">
                      <input
                        id="fileUpload"
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0] ?? null;
                          setSelectedFile(file);
                        }}
                      />
                      <label
                        htmlFor="fileUpload"
                        className="flex items-center justify-center gap-2
                              px-3 py-1
                              bg-gradient-to-r
                              from-red-600 to-red-600
                              hover:from-red-300 hover:to-red-300
                              text-white font-semibold
                              cursor-pointer
                              rounded-lg shadow-md
                              transition-all duration-300
                              hover:scale-105 hover:shadow-lg hover:text-black
                              focus:outline-none focus:ring-2 focus:ring-red-900 mb-2 "
                      >
                        Choose File
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between  gap-2">
                      <div className="p-2 px-3 border border-gray-300 rounded-xl text-sm bg-gray-100  text-gray-500 w-fit">
                        <div className="text-sm font-bold text-gray-700   flex items-center justify-center">
                          <span
                            onClick={() =>
                              handleGetFile(formData.qa_8d_report_att)
                            }
                            className="
      text-blue-400 underline cursor-pointer
      hover:text-blue-600
      active:text-blue-800
      transition-colors duration-150
    "
                          >
                            {formData.qa_8d_report_att}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={async () => {
                          const confirm = await Swal.fire({
                            icon: "warning",
                            title: "ยืนยันการลบ",
                            text: "คุณต้องการลบไฟล์นี้ใช่หรือไม่?",
                            showCancelButton: true,
                            confirmButtonText: "ตกลง",
                            cancelButtonText: "ยกเลิก",
                            confirmButtonColor: "#ef4444",
                            cancelButtonColor: "#9ca3af",
                          });

                          if (!confirm.isConfirmed) return null;
                          handleDeleteFile(formData.id);
                          setFormData((prev) => ({
                            ...prev,
                            qa_8d_report_att: "",
                          }));
                        }}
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
                  )}
                  {/* File Preview */}
                  <div className="md:col-span-3 lg:col-span-2">
                    {selectedFile && (
                      <div className="flex items-center justify-between bg-gray-100 p-2 rounded-lg border border-[#c7d9c9]">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            fill="none"
                            stroke="#487D4D"
                            strokeWidth="2"
                            className="flex-shrink-0"
                          >
                            <path d="M14 2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8l-4-4z" />
                            <polyline points="14 2 14 8 20 8" />
                          </svg>

                          <span className="text-sm text-gray-700 truncate flex-1 min-w-0">
                            {selectedFile.name}
                          </span>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={handleRemoveFile}
                          className="p-1 rounded-full hover:bg-red-200 transition"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="red"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remark */}
          <div className="col-span-2">
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,

                color: "#6D1112",
                fontSize: "0.95rem",
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                mt: 2,
              }}
            >
              💬 Remark :
            </Typography>
            <TextField
              fullWidth
              margin="normal"
              multiline
              minRows={3}
              label="QA Confirm Remark"
              value={formData.qa_confirm_remark}
              onChange={handleChange("qa_confirm_remark")}
              sx={textFieldStyles}
            />
          </div>
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          backgroundColor: "white",
          gap: 1.5,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            color: "#6b7280",
            textTransform: "none",
            fontSize: "1rem",
            fontWeight: 500,
            px: 3,
            py: 1,
            borderRadius: 2,
            transition: "all 0.3s ease",
            "&:hover": {
              transform: "scale(1.05)",
              backgroundColor: "#f3f4f6",
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            handleSubmit();
            setSelectedFile(null);
          }}
          variant="contained"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            px: 3,
            py: 1,
            background: "linear-gradient(to right, #DC0000, #DC0000)", // lime-600
            color: "#fff",

            fontWeight: 600,
            cursor: "pointer",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "all 0.3s ease",

            "&:hover": {
              background: "linear-gradient(to right,  #FF3838,#FF3838)", // lime-300
              transform: "scale(1.05)",
              color: "#000",
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
            },
            "&:focus": {
              outline: "none",
              boxShadow: "0 0 0 2px #FF3838", // lime-900
            },
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogQAConfirm;
