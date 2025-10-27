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
  }, [defaultData]); // 👈 trigger ทุกครั้งที่ defaultData เปลี่ยน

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
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          pb: 2,
          fontWeight: 600,
          fontSize: "1.25rem",
          color: "primary.main",
          position: "relative",

          animation: "fadeIn 0.5s ease-in-out",
          "@keyframes fadeIn": {
            from: { opacity: 0, transform: "translateY(-5px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
          "&::after": {
            content: '""',
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "100%",
            height: "3px",
            backgroundColor: "primary.main", // underline ใช้สี primary.main
            borderRadius: "3px",
          },
        }}
      >
        Job ID : A1_QA_Claim_{formData.id || "-"}
      </DialogTitle>

      <DialogContent dividers>
        {/* Claim Info Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1.5, color: "primary.main" }}
          >
            Claim Information
          </Typography>
          <Paper
            variant="outlined"
            sx={{ p: 2, backgroundColor: "grey.50", borderRadius: 2 }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontWeight: 500 }}
                >
                  Product Name
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 500 }}>
                  {formData.product_name || "-"}
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontWeight: 500 }}
                >
                  Defect Item
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 500 }}>
                  {formData.defect_item || "-"}
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontWeight: 500 }}
                >
                  Area
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 500 }}>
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
            sx={{ fontWeight: 600, mb: 1.5, color: "primary.main" }}
          >
            Occurrence
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              label="Proc ESC"
              name="proc_esc"
              value={formData.proc_esc}
              onChange={handleChange}
              size="small"
            />
            <TextField
              fullWidth
              label="Proc ESC Description"
              name="proc_esc_desc"
              value={formData.proc_esc_desc}
              onChange={handleChange}
              size="small"
            />
          </Box>
        </Box>

        {/* Action Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1.5, color: "primary.main" }}
          >
            Action
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              fullWidth
              label="CA Action"
              name="proc_esc_act_ca"
              value={formData.proc_esc_act_ca}
              onChange={handleChange}
              size="small"
            />
            <TextField
              fullWidth
              label="PA Action"
              name="proc_esc_act_pa"
              value={formData.proc_esc_act_pa}
              onChange={handleChange}
              size="small"
            />
          </Box>
        </Box>

        {/* Sign Off Section */}
        <Box>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1.5, color: "primary.main" }}
          >
            Sign Off
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              label="Action By"
              name="proc_esc_act_by"
              value={formData.proc_esc_act_by}
              onChange={handleChange}
              size="small"
            />
            <TextField
              fullWidth
              label="Approved By"
              name="proc_esc_act_apprv"
              value={formData.proc_esc_act_apprv}
              onChange={handleChange}
              size="small"
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogProcEsc;
