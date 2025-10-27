import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
  MenuItem,
} from "@mui/material";
// import HandleUpload from "../funcs/HandleUpload";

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

  useEffect(() => {
    if (open) {
      setFormData({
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
    }
  }, [open, defaultData]);

  const handleChange =
    (field: keyof QAUpdateData) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => onSubmit(formData);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
      {/* Title พร้อม animation และ underline */}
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
            backgroundColor: "primary.main",
            borderRadius: "3px",
          },
        }}
      >
        Create QA Claim Record
      </DialogTitle>

      {/* Content */}
      <DialogContent dividers>
        {/** Column 1 **/}
        <div className="grid grid-cols-7 gap-2">
          <div className="flex items-center justify-start">
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "primary.main" }}
            >
              Doc Info :
            </Typography>
          </div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="FAC SITE"
              value={formData.fac_site}
              onChange={handleChange("fac_site")}
              margin="dense"
            />
          </div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="PRODUCT TYPE"
              value={formData.product_type}
              onChange={handleChange("product_type")}
              margin="dense"
            />
          </div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="CAR NO"
              value={formData.car_no}
              onChange={handleChange("car_no")}
              margin="dense"
            />
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2">
          <div className="flex items-center justify-start">
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "primary.main" }}
            >
              Claim Info :
            </Typography>{" "}
          </div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="PRODUCT NAME"
              value={formData.product_name}
              onChange={handleChange("product_name")}
              margin="dense"
            />
          </div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="APN"
              value={formData.apn_no}
              onChange={handleChange("apn_no")}
              margin="dense"
            />
          </div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="INV LOT CLAIM"
              value={formData.inv_lot_claim}
              onChange={handleChange("inv_lot_claim")}
              margin="dense"
            />{" "}
          </div>
          <div className="col-span-1"></div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="DEFECT ITEM"
              value={formData.defect_item}
              onChange={handleChange("defect_item")}
              margin="dense"
            />{" "}
          </div>

          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="AREA"
              value={formData.area}
              onChange={handleChange("area")}
              margin="dense"
            />{" "}
          </div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="CLAIM FAILURE"
              value={formData.claim_failure}
              onChange={handleChange("claim_failure")}
              margin="dense"
            />{" "}
          </div>
          <div className="col-span-1"></div>
          <div className="col-span-2">
            <Typography>Claim Date</Typography>
            <TextField
              fullWidth
              size="small"
              type="date"
              value={formData.claim_date}
              onChange={handleChange("claim_date")}
              margin="dense"
            />{" "}
          </div>
          <div className="col-span-2">
            <Typography>RTV Date</Typography>
            <TextField
              fullWidth
              size="small"
              type="date"
              value={formData.rtv_date}
              onChange={handleChange("rtv_date")}
              margin="dense"
            />{" "}
          </div>
          <div className="col-span-2">
            <Typography>Plan Finish Date</Typography>
            <TextField
              fullWidth
              size="small"
              type="date"
              value={formData.pln_finish_date}
              onChange={handleChange("pln_finish_date")}
              margin="dense"
            />{" "}
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2">
          <div className="flex items-center justify-start col-span-1">
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "primary.main" }}
            >
              Optional :
            </Typography>
          </div>
          <div className="col-span-2">
            <div className="mt-4">
              <TextField
                fullWidth
                size="small"
                label="CUSTOMER"
                value={formData.customer}
                onChange={handleChange("customer")}
                margin="dense"
              />
            </div>
          </div>
          <div className="col-span-2">
            <div className="mt-4">
              <TextField
                fullWidth
                size="small"
                label="photo_att"
                value={formData.photo_att}
                onChange={handleChange("photo_att")}
                margin="dense"
              />
            </div>
          </div>
          {/* <div className="col-span-2">
            <HandleUpload
              label="PHOTO ATT"
              taskId={formData.apn_no || "N/A"}
              onUploadSuccess={(fileName) =>
                setFormData((prev) => ({ ...prev, photo_att: fileName }))
              }
            />
          </div> */}
          <div className="col-span-2">
            <div className="mt-4">
              <TextField
                select
                fullWidth
                size="small"
                label="SORT YN"
                value={formData.sort_yn}
                onChange={handleChange("sort_yn")}
                margin="dense"
              >
                <MenuItem value="Y">Y</MenuItem>
                <MenuItem value="N">N</MenuItem>
              </TextField>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2">
          <div className="flex items-center justify-start col-span-1">
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "primary.main" }}
            >
              Containment :
            </Typography>
          </div>
          <div className="col-span-2">
            <TextField
              fullWidth
              size="small"
              label="SORT MARK"
              value={formData.sort_mark}
              onChange={handleChange("sort_mark")}
              margin="dense"
            />
          </div>
          <div className="col-span-4">
            <TextField
              fullWidth
              size="small"
              label="QA ISSUE BY"
              value={formData.qa_issue_by}
              onChange={handleChange("qa_issue_by")}
              margin="dense"
            />
          </div>
        </div>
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
