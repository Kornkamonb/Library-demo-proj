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
  onSubmit: (data: QAConfirmData) => void;
  defaultData?: Partial<QAConfirmData>;
}

const DialogQAConfirm: React.FC<QAConfirmDialogProps> = ({
  open,
  onClose,
  onSubmit,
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

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };
  const maxSize = "10MB";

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
          ✅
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
            {/* Confirm By */}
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
                👤 Confirm By :
              </Typography>
              <TextField
                fullWidth
                margin="normal"
                label="QA Confirm By"
                value={formData.qa_confirm_by}
                onChange={handleChange("qa_confirm_by")}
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

            {/* 8D Report Attach */}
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
                  flexWrap: "wrap",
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
              <TextField
                fullWidth
                margin="normal"
                label="8D Report Attach"
                value={formData.qa_8d_report_att}
                onChange={handleChange("qa_8d_report_att")}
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
                label="QA Confirm Remark"
                value={formData.qa_confirm_remark}
                onChange={handleChange("qa_confirm_remark")}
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

export default DialogQAConfirm;
