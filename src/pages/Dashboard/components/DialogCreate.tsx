import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import Grid from "@mui/material/Grid";

interface QAUpdateData {
  fac_site: string;
  product_type: string;
  car_no: string;
  product_name: string;
  apn_no: string;
  inv_lot_claim: string;
  defect_item: string;
  area: string;
  claim_failure: string;
  claim_date: string;
  rtv_date: string;
  pln_finish_date: string;
  customer: string;
  photo_att: string;
  sort_yn: string;
  sort_mark: string;
  qa_issue_by: string;
}

interface QAUpdateDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAUpdateData) => void;
  defaultData?: Partial<QAUpdateData>;
}

const DialogCreate: React.FC<QAUpdateDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAUpdateData>({
    fac_site: defaultData.fac_site ?? "",
    product_type: defaultData.product_type ?? "",
    car_no: defaultData.car_no ?? "",
    product_name: defaultData.product_name ?? "",
    apn_no: defaultData.apn_no ?? "",
    inv_lot_claim: defaultData.inv_lot_claim ?? "",
    defect_item: defaultData.defect_item ?? "",
    area: defaultData.area ?? "",
    claim_failure: defaultData.claim_failure ?? "",
    claim_date: defaultData.claim_date ?? "",
    rtv_date: defaultData.rtv_date ?? "",
    pln_finish_date: defaultData.pln_finish_date ?? "",
    customer: defaultData.customer ?? "",
    photo_att: defaultData.photo_att ?? "",
    sort_yn: defaultData.sort_yn ?? "",
    sort_mark: defaultData.sort_mark ?? "",
    qa_issue_by: defaultData.qa_issue_by ?? "",
  });

  const handleChange =
    (field: keyof QAUpdateData) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setFormData((p) => ({ ...p, [field]: e.target.value }));

  const handleSubmit = () => onSubmit(formData);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle className="font-semibold text-blue-700">
        Update QA Record (17 Fields)
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={2}>
          <TextField
            fullWidth
            size="small"
            label="FAC SITE"
            value={formData.fac_site}
            onChange={handleChange("fac_site")}
          />

          <TextField
            fullWidth
            size="small"
            label="PRODUCT TYPE"
            value={formData.product_type}
            onChange={handleChange("product_type")}
          />

          <TextField
            fullWidth
            size="small"
            label="CAR NO"
            value={formData.car_no}
            onChange={handleChange("car_no")}
          />

          <TextField
            fullWidth
            size="small"
            label="PRODUCT NAME"
            value={formData.product_name}
            onChange={handleChange("product_name")}
          />

          <TextField
            fullWidth
            size="small"
            label="APN"
            value={formData.apn_no}
            onChange={handleChange("apn_no")}
          />

          <TextField
            fullWidth
            size="small"
            label="INV LOT CLAIM"
            value={formData.inv_lot_claim}
            onChange={handleChange("inv_lot_claim")}
          />

          <TextField
            fullWidth
            size="small"
            label="DEFECT ITEM"
            value={formData.defect_item}
            onChange={handleChange("defect_item")}
          />

          <TextField
            fullWidth
            size="small"
            label="AREA"
            value={formData.area}
            onChange={handleChange("area")}
          />

          <TextField
            fullWidth
            size="small"
            label="CLAIM FAILURE"
            value={formData.claim_failure}
            onChange={handleChange("claim_failure")}
          />
          <div>
            <p>claim_date</p>
            <TextField
              fullWidth
              size="small"
              type="date"
              value={formData.claim_date}
              onChange={handleChange("claim_date")}
            />
          </div>
          <div>
            <p>rtv_date</p>
            <TextField
              fullWidth
              size="small"
              type="date"
              value={formData.rtv_date}
              onChange={handleChange("rtv_date")}
            />
          </div>
          <div>
            <p>pln_finish_date</p>
            <TextField
              fullWidth
              size="small"
              type="date"
              value={formData.pln_finish_date}
              onChange={handleChange("pln_finish_date")}
            />
          </div>
          <TextField
            fullWidth
            size="small"
            label="CUSTOMER"
            value={formData.customer}
            onChange={handleChange("customer")}
          />

          <TextField
            fullWidth
            size="small"
            label="PHOTO ATT"
            value={formData.photo_att}
            onChange={handleChange("photo_att")}
            placeholder="filename or URL"
          />

          <TextField
            fullWidth
            size="small"
            label="SORT YN"
            value={formData.sort_yn}
            onChange={handleChange("sort_yn")}
            placeholder="Y / N"
          />

          <TextField
            fullWidth
            size="small"
            label="SORT MARK"
            value={formData.sort_mark}
            onChange={handleChange("sort_mark")}
          />

          <TextField
            fullWidth
            size="small"
            label="QA ISSUE BY"
            value={formData.qa_issue_by}
            onChange={handleChange("qa_issue_by")}
          />
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSubmit} color="primary">
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogCreate;
