import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

interface QAProcEscData {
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

  const handleChange =
    (field: keyof QAProcEscData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>QA Process ESC Information</DialogTitle>
      <DialogContent dividers>
        <TextField
          fullWidth
          margin="normal"
          label="Product Name"
          value={formData.product_name}
          onChange={handleChange("product_name")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Defect Item"
          value={formData.defect_item}
          onChange={handleChange("defect_item")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Area"
          value={formData.area}
          onChange={handleChange("area")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc ESC"
          value={formData.proc_esc}
          onChange={handleChange("proc_esc")}
        />
        <TextField
          fullWidth
          margin="normal"
          multiline
          minRows={2}
          label="Proc ESC Description"
          value={formData.proc_esc_desc}
          onChange={handleChange("proc_esc_desc")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc ESC Act CA"
          value={formData.proc_esc_act_ca}
          onChange={handleChange("proc_esc_act_ca")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc ESC Act PA"
          value={formData.proc_esc_act_pa}
          onChange={handleChange("proc_esc_act_pa")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc ESC Act By"
          value={formData.proc_esc_act_by}
          onChange={handleChange("proc_esc_act_by")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc ESC Act Apprv"
          value={formData.proc_esc_act_apprv}
          onChange={handleChange("proc_esc_act_apprv")}
        />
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
