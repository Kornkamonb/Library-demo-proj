import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Divider,
  Paper,
} from "@mui/material";
import Swal from "sweetalert2";

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface DialogProcRCProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: any) => void;
  defaultData: any;
}

export default function DialogProcRC({
  open,
  onClose,
  onSubmit,
  defaultData,
}: DialogProcRCProps) {
  const [formData, setFormData] = useState({
    id: "",
    product_name: "",
    defect_item: "",
    area: "",
    proc_rc: "",
    proc_rc_desc: "",
    proc_rc_act_ca: "",
    proc_rc_act_pa: "",
    proc_rc_act_by: "",
    proc_rc_act_apprv: "",
  });

  useEffect(() => {
    if (defaultData) {
      setFormData({
        id: defaultData.id || "",
        product_name: defaultData.product_name || "",
        defect_item: defaultData.defect_item || "",
        area: defaultData.area || "",
        proc_rc: defaultData.proc_rc || "",
        proc_rc_desc: defaultData.proc_rc_desc || "",
        proc_rc_act_ca: defaultData.proc_rc_act_ca || "",
        proc_rc_act_pa: defaultData.proc_rc_act_pa || "",
        proc_rc_act_by: defaultData.proc_rc_act_by || "",
        proc_rc_act_apprv: defaultData.proc_rc_act_apprv || "",
      });
    }
  }, [defaultData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.product_name || !formData.defect_item) {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูล",
        text: "Product Name และ Defect Item เป็นข้อมูลที่จำเป็น",
      });
      return;
    }

    onSubmit(formData);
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
          background: "linear-gradient(135deg, #FFB701 0%, #F5ECA2 100%)",
          color: "white",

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
          🔄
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
        {/* Claim Info Section */}
        <Box sx={{ mb: 1.5 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#FFB701",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            📊 Claim Information
          </Typography>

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
                    color: "#FFB701",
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
                    color: "#FFB701",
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
                    color: "#FFB701",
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
                color: "#FFB701",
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
                sx={{ mb: 2, borderColor: "#FFB701", borderWidth: 1.5 }}
              />
              <Box
                component={Paper}
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: "1px solid #e0e7ff",
                  backgroundColor: "white",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
                  },
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 space-y-2">
                  <TextField
                    fullWidth
                    label="Proc RC"
                    name="proc_rc"
                    value={formData.proc_rc}
                    onChange={handleChange}
                    size="small"
                    sx={textFieldStyles}
                  />
                  <TextField
                    fullWidth
                    label="Proc RC Description"
                    name="proc_rc_desc"
                    value={formData.proc_rc_desc}
                    onChange={handleChange}
                    size="small"
                    sx={textFieldStyles}
                    multiline // ✅ เปิดให้พิมพ์หลายบรรทัด
                    minRows={3} // ✅ จำนวนบรรทัดขั้นต่ำ
                    maxRows={7}
                  />
                </div>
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
                color: "#FFB701",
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
                sx={{ mb: 2, borderColor: "#FFB701", borderWidth: 1.5 }}
              />
              <Box
                component={Paper}
                elevation={0}
                sx={{
                  p: 2,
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
                  sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
                >
                  <TextField
                    fullWidth
                    label="CA Action"
                    name="proc_rc_act_ca"
                    value={formData.proc_rc_act_ca}
                    onChange={handleChange}
                    multiline // ✅ เปิดให้พิมพ์หลายบรรทัด
                    minRows={3} // ✅ จำนวนบรรทัดขั้นต่ำ
                    maxRows={6}
                    size="small"
                    sx={textFieldStyles}
                  />
                  <TextField
                    fullWidth
                    label="PA Action"
                    name="proc_rc_act_pa"
                    value={formData.proc_rc_act_pa}
                    onChange={handleChange}
                    size="small"
                    multiline // ✅ เปิดให้พิมพ์หลายบรรทัด
                    minRows={3} // ✅ จำนวนบรรทัดขั้นต่ำ
                    maxRows={6}
                    sx={textFieldStyles}
                  />
                </Box>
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
                color: "#FFB701",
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
                sx={{ mb: 2, borderColor: "#FFB701", borderWidth: 1.5 }}
              />
              <Box
                component={Paper}
                elevation={0}
                sx={{
                  p: 2,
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
                    name="proc_rc_act_by"
                    value={formData.proc_rc_act_by}
                    onChange={handleChange}
                    size="small"
                    sx={textFieldStyles}
                  />
                  <TextField
                    fullWidth
                    label="Approved By"
                    name="proc_rc_act_apprv"
                    value={formData.proc_rc_act_apprv}
                    onChange={handleChange}
                    size="small"
                    sx={textFieldStyles}
                  />
                </Box>
              </Box>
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
          ยกเลิก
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
            background: "linear-gradient(to right, #FFB701, #FFB701)", // lime-600
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "all 0.4s ease",
            "&:hover": {
              background: "linear-gradient(to right,  #F5ECA2, #F5ECA2)", // lime-300
              transform: "scale(1.05)",
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
              color: "#000",
            },
            "&:focus": {
              outline: "none",
              boxShadow: "0 0 0 2px  #F5ECA2", // lime-900
            },
          }}
        >
          บันทึก
        </Button>
      </DialogActions>
    </Dialog>
  );
}
