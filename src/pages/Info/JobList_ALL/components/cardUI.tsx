import React from "react";
import OngoingIcon from "../../../../../public/icon/ongoing.png";
import DeplayIcon from "../../../../../public/icon/delay_icon.png";
import CheckIcon from "../../../../../public/icon/check.png";

interface LotData {
  status: string;
  t_count: string;
}

interface Props {
  cardData: LotData[];
  onStatusClick?: (status: string) => void;
}

const RejectCardList: React.FC<Props> = ({ cardData, onStatusClick }) => {
  // รวมข้อมูลตาม lot (ให้แต่ละ lot มี open กับ short อยู่ใน object เดียว)
  //   const mergedLots = cardData.reduce((acc: any, item) => {
  //     if (!acc[item.lot]) {
  //       acc[item.lot] = {
  //         lot: item.lot,
  //         total_input_sum: item.total_input_sum,
  //         Open: 0,
  //         Short: 0,
  //       };
  //     }
  //     if (item.rej_pos) acc[item.lot][item.rej_pos] = Number(item.lot_rej_qty);
  //     return acc;
  //   }, {});

  //   const lotsArray = Object.values(mergedLots);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {cardData.map((item, index) => (
        <div
          key={`${item.status}-${item.t_count}-${index}`}
          onClick={() => onStatusClick?.(item.status)}
          className="group relative p-2 bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden"
        >
          {/* Background Gradient Accent */}
          <div
            className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 cursor-pointer ${
              item.status === "Finish"
                ? "bg-gradient-to-br from-blue-500/10 to-cyan-500/10"
                : item.status === "Delay"
                ? "bg-gradient-to-br from-purple-500/10 to-purple-500/10"
                : "bg-gradient-to-br from-orange-500/10 to-amber-500/10"
            }`}
          />

          {/* Content */}

          <div className="flex flex-wrap items-center justify-center gap-2">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <img
                src={
                  item.status === "Finish"
                    ? CheckIcon
                    : item.status === "Delay"
                    ? DeplayIcon
                    : OngoingIcon
                }
                alt={item.status}
                className="w-10 h-10"
              />
              {item.status}
            </h2>

            <div className="">
              <div
                className={`  items-center justify-between p-2 rounded-xl ${
                  item.status === "Finish"
                    ? "bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200"
                    : item.status === "Delay"
                    ? "bg-gradient-to-r from-purple-50 to-purple-50 border-2 border-purple-200"
                    : "bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-orange-200"
                }`}
              >
                <span className=" text-sm font-medium text-gray-500 ">
                  Count :
                </span>
                <span
                  className={`font-semibold ml-2 ${
                    item.status === "Finish"
                      ? "text-blue-700"
                      : item.status === "Delay"
                      ? "text-yellow-600"
                      : "text-orange-700"
                  }`}
                >
                  {item.t_count}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Accent Line */}
          <div
            className={`absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ${
              item.status === "Finish"
                ? "bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 "
                : item.status === "Delay"
                ? "bg-gradient-to-r from-purple-500 via-purple-500  to-purple-600"
                : "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600"
            }`}
          />
        </div>
      ))}
    </div>
  );
};

export default RejectCardList;
