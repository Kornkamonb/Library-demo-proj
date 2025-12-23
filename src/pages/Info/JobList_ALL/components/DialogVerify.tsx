import React, { useState, useEffect } from "react";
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
} from "@mui/material";

interface QAVerifyData {
  id: string;
  verify_ref_doc: string;
  verify_remark: string;
}

interface QAVerifyDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAVerifyData) => void;
  defaultData?: Partial<QAVerifyData>;
}

const DialogQAVerify: React.FC<QAVerifyDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAVerifyData>({
    id: defaultData.id || "",
    verify_ref_doc: defaultData.verify_ref_doc || "",
    verify_remark: defaultData.verify_remark || "",
  });

  // ✅ อัปเดตค่า formData ทุกครั้งที่ defaultData เปลี่ยน
  useEffect(() => {
    setFormData({
      id: defaultData.id || "",
      verify_ref_doc: defaultData.verify_ref_doc || "",
      verify_remark: defaultData.verify_remark || "",
    });
  }, [defaultData]);

  const handleChange =
    (field: keyof QAVerifyData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };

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
          background: "linear-gradient(135deg, #E18BF8 20%,#CD34F8 80%)",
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
          🔎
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
          <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
            {/* Verify Reference Document */}
            <div>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  color: "#65376E",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                📄 Verify Reference Document :
              </Typography>
              <TextField
                fullWidth
                margin="normal"
                label="Verify Reference Document"
                value={formData.verify_ref_doc}
                onChange={handleChange("verify_ref_doc")}
                sx={textFieldStyles}
              />
            </div>

            <div></div>

            {/* Remark */}
            <div className="col-span-2">
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  color: "#65376E",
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
                label="Verify Remark"
                value={formData.verify_remark}
                onChange={handleChange("verify_remark")}
                sx={textFieldStyles}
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
            transition: "all 0.3s ease",
            borderRadius: 2,
            "&:hover": {
              transform: "scale(1.2)",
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
            background: "linear-gradient(135deg,  #E18BF8 0%,  #E18BF8 100%)",
            textTransform: "none",
            fontSize: "1rem",
            fontWeight: 600,
            px: 3,
            py: 1,
            borderRadius: 2,
            color: "#000",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
            "&:hover": {
              background: "linear-gradient(135deg, #CD34F8 0%, #CD34F8 100%)",
              transform: "scale(1.2)",
              boxShadow: "0 6px 16px rgba(102, 126, 234, 0.4)",
              color: "#FFFF",
            },
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogQAVerify;
