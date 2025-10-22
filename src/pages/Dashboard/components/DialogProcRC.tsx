import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
} from "@mui/material";
import Swal from "sweetalert2";

interface DialogProcRCProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: any) => void; // รับแค่ formData
  defaultData: any;
}

export default function DialogProcRC({
  open,
  onClose,
  onSubmit,
  defaultData,
}: DialogProcRCProps) {
  const [formData, setFormData] = useState({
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

  // Update form เมื่อ defaultData เปลี่ยน
  useEffect(() => {
    if (defaultData) {
      setFormData({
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
    // ✅ เช็คข้อมูลที่จำเป็น
    if (!formData.product_name || !formData.defect_item) {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูล",
        text: "Product Name และ Defect Item เป็นข้อมูลที่จำเป็น",
      });
      return;
    }

    // ✅ ส่งแค่ formData
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Process RC</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <TextField
            fullWidth
            label="Product Name"
            name="product_name"
            value={formData.product_name}
            onChange={handleChange}
            disabled // แสดงอย่างเดียว ไม่ให้แก้ไข
          />

          <TextField
            fullWidth
            label="Defect Item"
            name="defect_item"
            value={formData.defect_item}
            onChange={handleChange}
            disabled
          />

          <TextField
            fullWidth
            label="Area"
            name="area"
            value={formData.area}
            onChange={handleChange}
            disabled
          />

          <TextField
            fullWidth
            label="Proc RC"
            name="proc_rc"
            value={formData.proc_rc}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Proc RC Description"
            name="proc_rc_desc"
            value={formData.proc_rc_desc}
            onChange={handleChange}
            multiline
            rows={3}
          />

          <TextField
            fullWidth
            label="CA Action"
            name="proc_rc_act_ca"
            value={formData.proc_rc_act_ca}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="PA Action"
            name="proc_rc_act_pa"
            value={formData.proc_rc_act_pa}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Action By"
            name="proc_rc_act_by"
            value={formData.proc_rc_act_by}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Approved By"
            name="proc_rc_act_apprv"
            value={formData.proc_rc_act_apprv}
            onChange={handleChange}
          />
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">
          ยกเลิก
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          บันทึก
        </Button>
      </DialogActions>
    </Dialog>
  );
}
