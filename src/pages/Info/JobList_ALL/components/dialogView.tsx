import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Chip,
} from "@mui/material";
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
}

interface Props {
  open: boolean;
  onClose: () => void;
  data: CarData | null;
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

export default function CarDetailDialog({ open, onClose, data }: Props) {
  if (!data) return null;
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      {/* Header */}
      <DialogTitle className="flex justify-between items-center bg-slate-800 text-white">
        <div className="font-semibold">
          {data.car_no} - {data.product_name} / {data.defect_item}
        </div>
        <div className="flex items-center gap-3">
          <Chip
            label={`STATUS: ${data.status}`}
            color={statusColor(data.status)}
          />
          <IconButton onClick={onClose}>
            <CloseIcon className="text-white" />
          </IconButton>
        </div>
      </DialogTitle>

      <DialogContent className="bg-slate-50">
        <div className="grid grid-cols-12 gap-4 mt-2">
          {/* Left column */}
          <div className="col-span-3 bg-white rounded-xl shadow p-4">
            <h3 className="font-semibold mb-2">CLAIM IDENTITY</h3>
            <div className="w-full h-40 bg-gray-100 rounded flex items-center justify-center mb-3">
              {data.photo_att ? (
                <img
                  src={`/upload/${data.photo_att}`}
                  alt="evidence"
                  className="object-contain h-full"
                />
              ) : (
                <span className="text-gray-400">NO IMAGE</span>
              )}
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
              <h3 className="font-semibold text-sky-700 mb-2">
                OCCURRENCE ANALYSIS
              </h3>
              <p className="text-sm text-gray-600">
                Root cause (manufacturing)
              </p>
              <div className="mt-2 p-3 border rounded text-sm text-gray-500">
                {data.proc_rc_desc}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-semibold text-orange-600 mb-2">
                ESCAPE ANALYSIS
              </h3>
              <p className="text-sm text-gray-600">Root cause (detection)</p>
              <div className="mt-2 p-3 border rounded text-sm text-gray-500">
                {data.proc_esc_desc}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-3 bg-white rounded-xl shadow p-4">
            <h3 className="font-semibold mb-2">INFO</h3>
            <ul className="text-sm space-y-2">
              <li>
                <b>Claim date:</b>{" "}
                {new Date(data.claim_date).toLocaleDateString()}
              </li>
              <li>
                <b>Plan finish:</b>{" "}
                {new Date(data.pln_finish_date).toLocaleDateString()}
              </li>
            </ul>

            <div className="mt-4">
              <h4 className="font-semibold mb-1">Follow‑Up Documents</h4>
              <ul className="text-sm list-disc list-inside text-gray-600">
                <li>XXX ✔</li>
                <li>XYZ ✖</li>
              </ul>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
