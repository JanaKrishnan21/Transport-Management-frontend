import { FaBus, FaRoute, FaUserGraduate, FaMoneyBillAlt } from "react-icons/fa";

const iconMap = {
  "Total Buses": <FaBus className="text-3xl text-purple-600" />,
  "Total Routes": <FaRoute className="text-3xl text-blue-600" />,
  "Total Students": <FaUserGraduate className="text-3xl text-green-600" />,
  "Pending Fees": <FaMoneyBillAlt className="text-3xl text-red-600" />,
};

export default function Card({ title, value }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex items-center gap-4 hover:shadow-lg transition duration-300">
      <div>{iconMap[title]}</div>
      <div>
        <h3 className="text-sm text-gray-500">{title}</h3>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
