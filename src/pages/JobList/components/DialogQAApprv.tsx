import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
  MenuItem,
  Box,
  Paper,
  Chip,
} from "@mui/material";
import dayjs from "dayjs";
// import { UseFeature } from "../hooks/UseFeature";

interface QAApprovalData {
  id: string;
  qa_apprv_by: string;
  hca_require: string;
  qa_apprv_remark: string;
}

interface QAApprovalDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAApprovalData & { update_date: string }) => void;
  defaultData?: Partial<QAApprovalData>;
  row?: any;
  handleOpenDialogHCA?: (row: any) => void;
}

const DialogQAApproval: React.FC<QAApprovalDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
  row,
  handleOpenDialogHCA,
}) => {
  const [formData, setFormData] = useState<QAApprovalData>({
    id: defaultData.id || "",
    qa_apprv_by: defaultData.qa_apprv_by || "",
    hca_require: defaultData.hca_require || "",
    qa_apprv_remark: defaultData.qa_apprv_remark || "",
  });

  // 🧠 useEffect: อัปเดต formData ทุกครั้งที่ defaultData เปลี่ยน
  useEffect(() => {
    setFormData({
      id: defaultData.id || "",
      qa_apprv_by: defaultData.qa_apprv_by || "",
      hca_require: defaultData.hca_require || "",
      qa_apprv_remark: defaultData.qa_apprv_remark || "",
    });
  }, [defaultData]);

  const handleChange =
    (field: keyof QAApprovalData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = () => {
    const dataToSubmit = {
      ...formData,
      update_date: dayjs().format("YYYY-MM-DD HH:mm:ss"),
    };
    onSubmit(dataToSubmit);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <DialogTitle
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
          🔍
        </Box>
        Job ID : A1_QA_Claim_{formData.id || "-"}
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          px: 3,
          py: 3,
          backgroundColor: "#f8f9fa",
        }}
      >
        <Box
          component={Paper}
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 2,
            border: "1px solid #e0e7ff",
            backgroundColor: "white",
          }}
        >
          <div className="grid grid-cols-2 gap-4">
            {/* QA Approve By */}
            <div>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  color: "#667eea",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                👤 QA Approve By :
              </Typography>
              <TextField
                fullWidth
                margin="normal"
                label="QA Approve By"
                value={formData.qa_apprv_by}
                onChange={handleChange("qa_apprv_by")}
                sx={{
                  mt: 0,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#667eea",
                  },
                }}
              />
            </div>

            <div></div>

            {/* HCA Require */}
            <div>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  color: "#667eea",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                📋 HCA Require :
              </Typography>
              <TextField
                select
                fullWidth
                margin="normal"
                label="HCA Require"
                value={formData.hca_require}
                onChange={handleChange("hca_require")}
                sx={{
                  mt: 0,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#667eea",
                  },
                }}
              >
                <MenuItem value="Y">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Chip
                      label="Yes"
                      size="small"
                      sx={{
                        backgroundColor: "#dcfce7",
                        color: "#15803d",
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </MenuItem>
                <MenuItem value="N">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Chip
                      label="No"
                      size="small"
                      sx={{
                        backgroundColor: "#fee2e2",
                        color: "#b91c1c",
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </MenuItem>
              </TextField>
            </div>

            {/* HCA Button */}
            <div className="flex items-center justify-center mt-8">
              <button
                onClick={() => {
                  if (handleOpenDialogHCA && row) {
                    handleOpenDialogHCA(row);
                  }
                }}
                disabled={
                  formData.hca_require === "N" || formData.hca_require === ""
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "140px",
                  height: "44px",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  borderRadius: "12px",
                  border: "none",
                  cursor:
                    formData.hca_require === "N" || formData.hca_require === ""
                      ? "not-allowed"
                      : "pointer",
                  transition: "all 0.3s ease",
                  background:
                    formData.hca_require === "N" || formData.hca_require === ""
                      ? "#e5e7eb"
                      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color:
                    formData.hca_require === "N" || formData.hca_require === ""
                      ? "#9ca3af"
                      : "white",
                  boxShadow:
                    formData.hca_require === "N" || formData.hca_require === ""
                      ? "none"
                      : "0 4px 12px rgba(102, 126, 234, 0.3)",
                  transform: "scale(1)",
                }}
                onMouseEnter={(e) => {
                  if (
                    formData.hca_require !== "N" &&
                    formData.hca_require !== ""
                  ) {
                    e.currentTarget.style.transform = "scale(1.05)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 16px rgba(102, 126, 234, 0.4)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (
                    formData.hca_require !== "N" &&
                    formData.hca_require !== ""
                  ) {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(102, 126, 234, 0.3)";
                  }
                }}
              >
                <span style={{ fontSize: "1.1rem" }}>📄</span>
                Open HCA
              </button>
            </div>

            {/* Remark */}
            <div className="col-span-2">
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  color: "#667eea",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                💬 Remark :
              </Typography>
              <TextField
                fullWidth
                margin="normal"
                multiline
                minRows={3}
                label="QA Approve Remark"
                value={formData.qa_apprv_remark}
                onChange={handleChange("qa_apprv_remark")}
                sx={{
                  mt: 0,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#667eea",
                  },
                }}
              />
            </div>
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
            "&:hover": {
              backgroundColor: "#f3f4f6",
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            textTransform: "none",
            fontSize: "1rem",
            fontWeight: 600,
            px: 3,
            py: 1,
            borderRadius: 2,
            boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
            "&:hover": {
              background: "linear-gradient(135deg, #5568d3 0%, #63408a 100%)",
              boxShadow: "0 6px 16px rgba(102, 126, 234, 0.4)",
            },
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogQAApproval;
