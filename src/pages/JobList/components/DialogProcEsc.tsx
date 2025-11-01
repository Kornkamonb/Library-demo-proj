import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Divider,
} from "@mui/material";

interface QAProcEscData {
  id: string;
  product_name: string;
  defect_item: string;
  area: string;
  proc_esc: string;
  proc_esc_desc: string;
  proc_esc_act_ca: string;
  proc_esc_act_pa: string;
  proc_esc_act_by: string;
  proc_esc_act_apprv: string;
}

interface QAProcEscDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAProcEscData) => void;
  defaultData?: Partial<QAProcEscData>;
}

const DialogProcEsc: React.FC<QAProcEscDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAProcEscData>({
    id: defaultData.id || "",
    product_name: defaultData.product_name || "",
    defect_item: defaultData.defect_item || "",
    area: defaultData.area || "",
    proc_esc: defaultData.proc_esc || "",
    proc_esc_desc: defaultData.proc_esc_desc || "",
    proc_esc_act_ca: defaultData.proc_esc_act_ca || "",
    proc_esc_act_pa: defaultData.proc_esc_act_pa || "",
    proc_esc_act_by: defaultData.proc_esc_act_by || "",
    proc_esc_act_apprv: defaultData.proc_esc_act_apprv || "",
  });

  // 🧠 useEffect เพื่ออัปเดต formData ทุกครั้งที่ defaultData เปลี่ยน
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      id: defaultData.id || "",
      product_name: defaultData.product_name || "",
      defect_item: defaultData.defect_item || "",
      area: defaultData.area || "",
      proc_esc: defaultData.proc_esc || "",
      proc_esc_desc: defaultData.proc_esc_desc || "",
      proc_esc_act_ca: defaultData.proc_esc_act_ca || "",
      proc_esc_act_pa: defaultData.proc_esc_act_pa || "",
      proc_esc_act_by: defaultData.proc_esc_act_by || "",
      proc_esc_act_apprv: defaultData.proc_esc_act_apprv || "",
    }));
  }, [defaultData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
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
          background: "linear-gradient(135deg, #25CDE6 0%, #C0ECF3 100%)",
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
          🔧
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
        {/* Claim Info Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#25CDE6",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            📊 Claim Information
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#25CDE6", borderWidth: 1.5 }} />
          <Paper
            elevation={0}
            sx={{
              p: 3,
              backgroundColor: "white",
              borderRadius: 2,
              border: "1px solid #e0e7ff",
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 3,
              }}
            >
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    color: "#25CDE6",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontSize: "0.7rem",
                  }}
                >
                  Product Name
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.5,
                    fontWeight: 600,
                    color: "#1f2937",
                    fontSize: "0.95rem",
                  }}
                >
                  {formData.product_name || "-"}
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    color: "#25CDE6",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontSize: "0.7rem",
                  }}
                >
                  Defect Item
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.5,
                    fontWeight: 600,
                    color: "#1f2937",
                    fontSize: "0.95rem",
                  }}
                >
                  {formData.defect_item || "-"}
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    color: "#25CDE6",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontSize: "0.7rem",
                  }}
                >
                  Area
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.5,
                    fontWeight: 600,
                    color: "#1f2937",
                    fontSize: "0.95rem",
                  }}
                >
                  {formData.area || "-"}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Occurrence Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#25CDE6",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            🔍 Occurrence
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#25CDE6", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 2.5,
              }}
            >
              <TextField
                fullWidth
                label="Proc ESC"
                name="proc_esc"
                value={formData.proc_esc}
                onChange={handleChange}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#25CDE6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#25CDE6",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#25CDE6",
                  },
                }}
              />
              <TextField
                fullWidth
                label="Proc ESC Description"
                name="proc_esc_desc"
                value={formData.proc_esc_desc}
                onChange={handleChange}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#25CDE6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#25CDE6",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#25CDE6",
                  },
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* Action Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#25CDE6",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            ⚡ Action
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#25CDE6", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <TextField
                fullWidth
                label="CA Action"
                name="proc_esc_act_ca"
                value={formData.proc_esc_act_ca}
                multiline // ✅ เปิดให้พิมพ์หลายบรรทัด
                minRows={3} // ✅ จำนวนบรรทัดขั้นต่ำ
                maxRows={6}
                onChange={handleChange}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#25CDE6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#25CDE6",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#25CDE6",
                  },
                }}
              />
              <TextField
                fullWidth
                label="PA Action"
                name="proc_esc_act_pa"
                value={formData.proc_esc_act_pa}
                onChange={handleChange}
                multiline // ✅ เปิดให้พิมพ์หลายบรรทัด
                minRows={3} // ✅ จำนวนบรรทัดขั้นต่ำ
                maxRows={6}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#25CDE6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#25CDE6",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#25CDE6",
                  },
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* Sign Off Section */}
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#25CDE6",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            ✍️ Sign Off
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#25CDE6", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 2.5,
              }}
            >
              <TextField
                fullWidth
                label="Action By"
                name="proc_esc_act_by"
                value={formData.proc_esc_act_by}
                onChange={handleChange}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#25CDE6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#25CDE6",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#25CDE6",
                  },
                }}
              />
              <TextField
                fullWidth
                label="Approved By"
                name="proc_esc_act_apprv"
                value={formData.proc_esc_act_apprv}
                onChange={handleChange}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1.5,
                    backgroundColor: "#fafbff",
                    "&:hover fieldset": {
                      borderColor: "#25CDE6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#25CDE6",
                      borderWidth: 2,
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#25CDE6",
                  },
                }}
              />
            </Box>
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
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #25CDE6 0%, #C0ECF3 100%)",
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

export default DialogProcEsc;
