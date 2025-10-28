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
// import TelegramIcon from "@mui/icons-material/Telegram";
import { handleUpdateHRC } from "../funcs/HandleUpdateHRC";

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
  selectedRow,
}) => {
  const { form, setForm, PostDataHRC } = handleUpdateHRC(formData, selectedRow);

  const [localForm, setLocalForm] = useState(form);

  // 🧠 Sync form from hook whenever it changes
  useEffect(() => {
    setLocalForm(form);
  }, [form]);

  const handleChange =
    (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setLocalForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = async () => {
    // update form in hook before saving
    setForm(localForm);
    await PostDataHRC();
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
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
        }}
      >
        HCA Report {formData?.id ? `- ID: ${formData.id}` : ""}
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          px: 3,
          py: 3,
          backgroundColor: "#f8f9fa",
        }}
      >
        {/* Register Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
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
          <Divider sx={{ mb: 2, borderColor: "#667eea", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              mb: 2,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 2.5,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <TextField
              label="Car No"
              value={localForm.car_no}
              onChange={handleChange("car_no")}
              fullWidth
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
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
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#667eea",
                  },
                }}
              />
            </div>
            <TextField
              label="HCA No"
              value={localForm.hca_no}
              onChange={handleChange("hca_no")}
              fullWidth
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
            />
            <TextField
              label="Distribute To"
              value={localForm.distri_to}
              onChange={handleChange("distri_to")}
              fullWidth
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
            />
            <TextField
              label="Issue Date"
              type="date"
              value={localForm.doc_issue_date}
              onChange={handleChange("doc_issue_date")}
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
            />
          </Box>
        </Box>

        {/* Response Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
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
          <Divider sx={{ mb: 2, borderColor: "#667eea", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              mb: 2,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 2.5,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <TextField
              label="Plan Date"
              type="date"
              value={localForm.plan_date}
              onChange={handleChange("plan_date")}
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
            />
            <TextField
              label="Responsible DRI"
              value={localForm.resp_dri}
              onChange={handleChange("resp_dri")}
              fullWidth
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
            />
            <TextField
              label="Finish Date"
              type="date"
              value={localForm.finish_date}
              onChange={handleChange("finish_date")}
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
            />
            <div className="col-span-2">
              <TextField
                label="Note Result"
                value={localForm.note_result}
                onChange={handleChange("note_result")}
                multiline
                rows={2}
                fullWidth
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#667eea",
                  },
                }}
              />
            </div>
          </Box>
        </Box>

        {/* Approval Section */}
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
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
          <Divider sx={{ mb: 2, borderColor: "#667eea", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 2.5,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <TextField
              label="Approved By"
              value={localForm.approve_by}
              onChange={handleChange("approve_by")}
              fullWidth
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
            />
            <TextField
              label="Approve Date"
              type="date"
              value={localForm.approve_date}
              onChange={handleChange("approve_date")}
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1.5,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#667eea",
                },
              }}
            />
          </Box>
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
          Close
        </Button>
        <Button
          onClick={handleSave}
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
          Save HCA
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogHCAReport;
