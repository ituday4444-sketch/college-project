import { Package, AlertTriangle, XCircle } from "react-feather";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold text-slate-800">
        Inventory Management System
      </h1>

      <p className="text-gray-500 mt-2">
        Welcome to your dashboard.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

        <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Total Products</p>
            <h2 className="text-4xl font-bold text-blue-600">0</h2>
          </div>

          <Package size={45} className="text-blue-600" />
        </div>

        <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Low Stock</p>
            <h2 className="text-4xl font-bold text-yellow-500">0</h2>
          </div>

          <AlertTriangle size={45} className="text-yellow-500" />
        </div>

        <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Out of Stock</p>
            <h2 className="text-4xl font-bold text-red-600">0</h2>
          </div>

          <XCircle size={45} className="text-red-600" />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;