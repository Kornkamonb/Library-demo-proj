import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Chip,
  Box,
} from "@mui/material";
import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";

interface CarData {
  car_no: string;
  product_name: string;
  defect_item: string;
  fac_site: string;
  apn_no: string;
  inv_lot_claim: string;
  customer: string;
  claim_date: string;
  pln_finish_date: string;
  status: string;
  photo_att?: string | null;
  proc_rc_desc: string;
  proc_esc_desc: string;
  proc_rc_act_ca: string;
  proc_rc_act_pa: string;
  proc_rc_act_by: string;
  proc_rc_act_apprv: string;
  qa_confirm_by: string;
  qa_apprv_by: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  data: CarData | null;
  image?: string | null;
}

const statusColor = (status: string) => {
  switch (status) {
    case "Finish":
      return "success";
    case "Delay":
      return "warning";
    default:
      return "info";
  }
};

export default function CarDetailDialog({ open, onClose, data, image }: Props) {
  if (!data) return null;

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [openPreview, setOpenPreview] = useState(false);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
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
      {/* Header */}
      <DialogTitle className="flex justify-between items-center bg-slate-300 text-black">
        <div className="font-semibold">
          {data.car_no} - {data.product_name} / {data.defect_item}
        </div>
        <div className="flex items-center gap-3">
          <Chip
            label={`STATUS: ${data.status}`}
            color={statusColor(data.status)}
          />
          <IconButton onClick={onClose}>
            <CloseIcon className="text-black" />
          </IconButton>
        </div>
      </DialogTitle>

      <DialogContent className="bg-slate-50">
        <div className="grid grid-cols-12 gap-4 mt-2">
          {/* Left column */}
          <div className="col-span-3 bg-white rounded-xl shadow p-4">
            <h3 className="font-semibold mb-2">CLAIM IDENTITY</h3>
            <div className="w-full h-40 bg-gray-100 rounded flex items-center justify-center mb-3">
              <div className="relative w-full h-40 bg-gray-100 rounded mb-3 overflow-hidden group">
                {image ? (
                  <Box
                    component="img"
                    src={image}
                    alt="QA Claim"
                    onClick={() => {
                      setPreviewImage(image);
                      setOpenPreview(true);
                    }}
                    sx={{
                      mt: 1,
                      maxHeight: 200,
                      maxWidth: "100%",
                      objectFit: "contain",
                      borderRadius: 2,
                      cursor: "pointer",
                      transition: "0.2s",
                      "&:hover": {
                        opacity: 0.85,
                        transform: "scale(1.05)",
                      },
                    }}
                  />
                ) : (
                  <span className="text-sm text-gray-400">
                    No image available
                  </span>
                )}
                {openPreview && previewImage && (
                  <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
                    onClick={() => setOpenPreview(false)}
                  >
                    <div
                      className="relative max-w-[90vw] max-h-[90vh]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => setOpenPreview(false)}
                        className="absolute -top-4 -right-4 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-gray-200"
                      >
                        ✕
                      </button>

                      <img
                        src={previewImage}
                        alt="full preview"
                        className="max-w-full max-h-[90vh] rounded-lg shadow-lg object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <ul className="text-sm space-y-1">
              <li>
                <b>Factory:</b> {data.fac_site}
              </li>
              <li>
                <b>APN:</b> {data.apn_no}
              </li>
              <li>
                <b>Lot No:</b> {data.inv_lot_claim}
              </li>
              <li>
                <b>Customer:</b> {data.customer}
              </li>
            </ul>
          </div>

          {/* Center column */}
          <div className="col-span-6 space-y-4">
            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-semibold text-blue-700 mb-2">Root cause</h3>
              <p className="text-sm text-gray-600">Root cause</p>
              <div className="mt-2 p-3 border rounded text-sm text-gray-500">
                {data.proc_rc_desc}
              </div>

              <p className="text-sm text-gray-600 mt-2">Escape root cause </p>
              <div className="mt-2 p-3 border rounded text-sm text-gray-500">
                {data.proc_esc_desc}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-semibold text-green-600 mb-2">ACTION</h3>
              <p className="text-sm text-gray-600">Corrective Action</p>
              <div className="mt-2 p-3 border rounded text-sm text-gray-500">
                {data.proc_rc_act_ca}
              </div>
              <p className="text-sm text-gray-600 mt-2 ">Preventive Action</p>
              <div className="mt-2 p-3 border rounded text-sm text-gray-500">
                {data.proc_rc_act_pa}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-3 bg-white rounded-xl shadow p-4">
            <h3 className="font-semibold mb-2">INFO</h3>
            <ul className="text-sm list-disc list-inside text-gray-600">
              <li>
                <b>Claim date:</b>{" "}
                {new Date(data.claim_date).toLocaleDateString()}
              </li>
              <li>
                <b>Plan finish:</b>{" "}
                {new Date(data.pln_finish_date).toLocaleDateString()}
              </li>
            </ul>

            <h3 className="font-semibold mb-2 mt-5">Person in Charge (PIC)</h3>
            <ul className="text-sm list-disc list-inside text-gray-600">
              <li>
                <b>Action by:</b> {data.proc_rc_act_by}
              </li>
              <li>
                <b>Confirm action by:</b> {data.proc_rc_act_apprv}
              </li>
              <li>
                <b>QA Confirm by:</b> {data.qa_confirm_by}
              </li>
              <li>
                <b>QA Approve by:</b> {data.qa_apprv_by}
              </li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
