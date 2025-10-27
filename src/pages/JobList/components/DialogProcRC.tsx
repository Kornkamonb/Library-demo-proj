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

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          pb: 2,
          fontWeight: 600,
          fontSize: "1.25rem",
          color: "primary.main", // ใช้สี primary.main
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
      <Divider />

      <DialogContent>
        {/* Claim Info Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              mb: 1.5,
              color: "primary.main",
            }}
          >
            Claim Information
          </Typography>
          <Paper
            variant="outlined"
            sx={{
              p: 2,
              backgroundColor: "grey.50",
              borderRadius: 2,
            }}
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
            sx={{
              fontWeight: 600,
              mb: 1.5,
              color: "primary.main",
            }}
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
              label="Proc RC"
              name="proc_rc"
              value={formData.proc_rc}
              onChange={handleChange}
              size="small"
            />
            <TextField
              fullWidth
              label="Proc RC Description"
              name="proc_rc_desc"
              value={formData.proc_rc_desc}
              onChange={handleChange}
              size="small"
            />
          </Box>
        </Box>

        {/* Action Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              mb: 1.5,
              color: "primary.main",
            }}
          >
            Action
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              fullWidth
              label="CA Action"
              name="proc_rc_act_ca"
              value={formData.proc_rc_act_ca}
              onChange={handleChange}
              size="small"
            />
            <TextField
              fullWidth
              label="PA Action"
              name="proc_rc_act_pa"
              value={formData.proc_rc_act_pa}
              onChange={handleChange}
              size="small"
            />
          </Box>
        </Box>

        {/* Sign Off Section */}
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              mb: 1.5,
              color: "primary.main",
            }}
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
              name="proc_rc_act_by"
              value={formData.proc_rc_act_by}
              onChange={handleChange}
              size="small"
            />
            <TextField
              fullWidth
              label="Approved By"
              name="proc_rc_act_apprv"
              value={formData.proc_rc_act_apprv}
              onChange={handleChange}
              size="small"
            />
          </Box>
        </Box>
      </DialogContent>

      <Divider />
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit" sx={{ minWidth: 100 }}>
          ยกเลิก
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
          sx={{ minWidth: 100 }}
        >
          บันทึก
        </Button>
      </DialogActions>
    </Dialog>
  );
}
