import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

interface QAProcData {
  product_name: string;
  defect_item: string;
  area: string;
  proc_rc: string;
  proc_rc_desc: string;
  proc_rc_act_ca: string;
  proc_rc_act_pa: string;
  proc_rc_act_by: string;
  proc_rc_act_apprv: string;
}

interface QAProcDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (row: any, data: QAProcData) => void;
  defaultData?: Partial<QAProcData>;
}

const DialogProcRC: React.FC<QAProcDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAProcData>({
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

  const handleChange =
    (field: keyof QAProcData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = () => {
    onSubmit(defaultData, formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>QA Process RC Information</DialogTitle>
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
          label="Proc RC"
          value={formData.proc_rc}
          onChange={handleChange("proc_rc")}
        />
        <TextField
          fullWidth
          margin="normal"
          multiline
          minRows={2}
          label="Proc RC Description"
          value={formData.proc_rc_desc}
          onChange={handleChange("proc_rc_desc")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc RC Act CA"
          value={formData.proc_rc_act_ca}
          onChange={handleChange("proc_rc_act_ca")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc RC Act PA"
          value={formData.proc_rc_act_pa}
          onChange={handleChange("proc_rc_act_pa")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc RC Act By"
          value={formData.proc_rc_act_by}
          onChange={handleChange("proc_rc_act_by")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Proc RC Act Apprv"
          value={formData.proc_rc_act_apprv}
          onChange={handleChange("proc_rc_act_apprv")}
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

export default DialogProcRC;
