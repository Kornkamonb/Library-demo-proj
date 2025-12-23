import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Divider,
  Box,
  Paper,
} from "@mui/material";
import { handleUpdateHCA } from "../funcs/HandleUpdateHCA";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface HCAReportDialogProps {
  open: boolean;
  onClose: () => void;
  formData: any;
  selectedRow: any;
}

const DialogHCAReport: React.FC<HCAReportDialogProps> = ({
  open,
  onClose,
  formData,
}) => {
  const [localForm, setLocalForm] = useState(formData);

  // Sync props formData เมื่อเปลี่ยน
  useEffect(() => {
    setLocalForm(formData);
  }, [formData]);

  const handleChange =
    (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setLocalForm((prev: any) => ({ ...prev, [field]: e.target.value }));

  const handleSave = async () => {
    // เรียก function handleUpdateHCA ตรง ๆ
    try {
      const result = await handleUpdateHCA(localForm);
      if (result.success) {
        onClose();
      }
    } catch (error) {
      console.error("HCA update error:", error);
    }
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
      maxWidth="lg"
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
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",

          fontSize: "1.25rem",
          fontWeight: 600,
          letterSpacing: "0.5px",
        }}
      >
        HCA Report {formData?.id ? `- ID: ${formData.id}` : ""}
      </DialogTitle>

      <DialogContent dividers sx={{ px: 2, py: 2, backgroundColor: "#f8f9fa" }}>
        {/* Register Section */}

        <Accordion
          className="mb-3"
          sx={{
            borderRadius: 3, // ปรับความโค้ง (0–24)
            overflow: "hidden", // สำคัญมาก ไม่งั้นจะไม่โค้ง
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#667eea",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              📋 Register
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Divider
                sx={{ mb: 2, borderColor: "#667eea", borderWidth: 1.5 }}
              />
              <Box
                component={Paper}
                elevation={0}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 2.5,
                  borderRadius: 2,
                }}
              >
                <TextField
                  label="Car No"
                  value={localForm.car_no}
                  onChange={handleChange("car_no")}
                  fullWidth
                  size="small"
                  sx={textFieldStyles}
                />
                <div className="col-span-2">
                  <TextField
                    label="Action Distribution"
                    value={localForm.action_distribution}
                    onChange={handleChange("action_distribution")}
                    multiline
                    rows={4}
                    fullWidth
                    size="small"
                    sx={textFieldStyles}
                  />
                </div>
                <TextField
                  label="HCA No"
                  value={localForm.hca_no}
                  onChange={handleChange("hca_no")}
                  fullWidth
                  size="small"
                  sx={textFieldStyles}
                />
                <TextField
                  label="Distribute To"
                  value={localForm.distri_to}
                  onChange={handleChange("distri_to")}
                  fullWidth
                  size="small"
                  sx={textFieldStyles}
                />
                <TextField
                  label="Issue Date"
                  type="date"
                  value={localForm.doc_issue_date}
                  onChange={handleChange("doc_issue_date")}
                  fullWidth
                  size="small"
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  sx={textFieldStyles}
                />
              </Box>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* Response Section */}

        <Accordion
          className="mb-3"
          sx={{
            borderRadius: 3, // ปรับความโค้ง (0–24)
            overflow: "hidden", // สำคัญมาก ไม่งั้นจะไม่โค้ง
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#667eea",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              💬 Response
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Divider
                sx={{ mb: 2, borderColor: "#667eea", borderWidth: 1.5 }}
              />
              <Box
                component={Paper}
                elevation={0}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 2.5,
                  borderRadius: 2,
                }}
              >
                <TextField
                  label="Plan Date"
                  type="date"
                  value={localForm.plan_date}
                  onChange={handleChange("plan_date")}
                  fullWidth
                  size="small"
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  sx={textFieldStyles}
                />
                <TextField
                  label="Responsible DRI"
                  value={localForm.resp_dri}
                  onChange={handleChange("resp_dri")}
                  fullWidth
                  size="small"
                  sx={textFieldStyles}
                />
                <TextField
                  label="Finish Date"
                  type="date"
                  value={localForm.finish_date}
                  onChange={handleChange("finish_date")}
                  fullWidth
                  size="small"
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  sx={textFieldStyles}
                />
                <TextField
                  label="Note Result"
                  value={localForm.note_result}
                  onChange={handleChange("note_result")}
                  multiline
                  rows={2}
                  fullWidth
                  size="small"
                  sx={textFieldStyles}
                />
              </Box>
            </Box>
          </AccordionDetails>
        </Accordion>

        <Accordion
          className="mb-3"
          sx={{
            borderRadius: 3, // ปรับความโค้ง (0–24)
            overflow: "hidden", // สำคัญมาก ไม่งั้นจะไม่โค้ง
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#667eea",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              ✅ Approval
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Divider
                sx={{ mb: 1.5, borderColor: "#667eea", borderWidth: 1.5 }}
              />
              <Box
                component={Paper}
                elevation={0}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 2.5,
                  borderRadius: 2,
                }}
              >
                <TextField
                  label="Approved By"
                  value={localForm.approve_by}
                  onChange={handleChange("approve_by")}
                  fullWidth
                  sx={textFieldStyles}
                  size="small"
                />
                <TextField
                  label="Approve Date"
                  type="date"
                  value={localForm.approve_date}
                  onChange={handleChange("approve_date")}
                  fullWidth
                  size="small"
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  sx={textFieldStyles}
                />
              </Box>
            </Box>
          </AccordionDetails>
        </Accordion>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, backgroundColor: "white", gap: 1.5 }}>
        <Button
          onClick={onClose}
          sx={{ color: "#6b7280", textTransform: "none" }}
        >
          Close
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            px: 3,
            py: 1,
            background: "linear-gradient(to right,  #764ba2,  #764ba2)", // lime-600
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "all 0.3s ease",
            "&:hover": {
              background: "linear-gradient(to right, #667eea, #667eea)", // lime-300
              transform: "scale(1.05)",
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
              color: "#000",
            },
            "&:focus": {
              outline: "none",
              boxShadow: "0 0 0 2px #667eea", // lime-900
            },
          }}
        >
          Save HCA
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogHCAReport;
