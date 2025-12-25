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

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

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
          background: "linear-gradient(135deg,#7132CA 0%, #7132CA 100%)",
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
              color: "#7132CA",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            📊 Claim Information
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#7132CA", borderWidth: 1.5 }} />
          <Paper
            elevation={0}
            sx={{
              p: 2,
              backgroundColor: "white",
              borderRadius: 2,
              border: "1px solid #e0e7ff",
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3">
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    color: "#7132CA",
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
                    color: "#7132CA",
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
                    color: "#7132CA",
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
            </div>
          </Paper>
        </Box>

        {/* Occurrence Section */}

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
                color: "#7132CA",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              🔍 Occurrence
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Divider
                sx={{ mb: 2, borderColor: "#7132CA", borderWidth: 1.5 }}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 space-y-2">
                <TextField
                  fullWidth
                  label="Proc ESC"
                  name="proc_esc"
                  value={formData.proc_esc}
                  onChange={handleChange}
                  size="small"
                  sx={textFieldStyles}
                />
                <TextField
                  fullWidth
                  label="Proc ESC Description"
                  name="proc_esc_desc"
                  value={formData.proc_esc_desc}
                  onChange={handleChange}
                  size="small"
                  sx={textFieldStyles}
                  multiline // ✅ เปิดให้พิมพ์หลายบรรทัด
                  minRows={3} // ✅ จำนวนบรรทัดขั้นต่ำ
                  maxRows={7}
                />
              </div>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* Action Section */}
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
                color: "#7132CA",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              ⚡ Action
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Divider
                sx={{ mb: 2, borderColor: "#7132CA", borderWidth: 1.5 }}
              />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                <TextField
                  fullWidth
                  label="CA Action"
                  name="proc_esc_act_ca"
                  value={formData.proc_esc_act_ca}
                  multiline
                  minRows={3}
                  maxRows={6}
                  onChange={handleChange}
                  size="small"
                  sx={textFieldStyles}
                />
                <TextField
                  fullWidth
                  label="PA Action"
                  name="proc_esc_act_pa"
                  value={formData.proc_esc_act_pa}
                  onChange={handleChange}
                  multiline
                  minRows={3}
                  maxRows={6}
                  size="small"
                  sx={textFieldStyles}
                />
              </Box>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* Sign Off Section */}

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
                color: "#7132CA",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              ✍️ Sign Off
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Divider
                sx={{ mb: 2, borderColor: "#7132CA", borderWidth: 1.5 }}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 space-y-2">
                <TextField
                  fullWidth
                  label="Action By"
                  name="proc_esc_act_by"
                  value={formData.proc_esc_act_by}
                  onChange={handleChange}
                  size="small"
                  sx={textFieldStyles}
                />
                <TextField
                  fullWidth
                  label="Approved By"
                  name="proc_esc_act_apprv"
                  value={formData.proc_esc_act_apprv}
                  onChange={handleChange}
                  size="small"
                  sx={textFieldStyles}
                />
              </div>
            </Box>
          </AccordionDetails>
        </Accordion>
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
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            px: 3,
            py: 1,
            background: "linear-gradient(to right, #7132CA, #7132CA)", // lime-600
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "all 0.5s ease",
            "&:hover": {
              background: "linear-gradient(to right, #C47BE4,#C47BE4)", // lime-300
              transform: "scale(1.05)",
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
              color: "#000",
            },
            "&:focus": {
              outline: "none",
              boxShadow: "0 0 0 2px #C47BE4", // lime-900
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
