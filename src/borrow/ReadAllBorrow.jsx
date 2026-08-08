import axios from "axios";
import { Plus, Undo2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../Navbar";

const statusColor = {
  borrowed: "text-amber-600",
  returned: "text-emerald-600",
}

const ReadAllBorrow = () => {
  const [borrow, setBorrow] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const getData = async () => {
    let result = await axios({
      url: "http://localhost:8000/borrow",
      method: "get",
    })
    setBorrow(result.data.result);
  }

  useEffect(() => {
    getData();
  }, [])

  const filteredBorrows = borrow.filter((item) => {
    if(search === "") return true;
    return item.status.toLowerCase().includes(search.toLowerCase());
  })

  const handleReturn = async (item) => {
    try {
      await axios({
        url: `http://localhost:8000/borrow/${item._id}`,
        method: "patch",
        data: { status: "returned", returnedDate: new Date() },
      });

      await axios({
        url: `http://localhost:8000/book/${item.bookId}`,
        method: "patch",
        data: { status: "available" },
      });

      toast.success("Book Returned Successfully");
      getData();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Navbar />
      <div className="px-8 py-10 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-pink-900 text-2xl font-bold mb-1.5">Borrowed Books</h1>
            <p className="text-pink-700/70 text-sm">Track current and past borrows.</p>
          </div>
          <div className="flex items-center justify-between space-x-5 mb-6">
            <select
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 bg-white border border-pink-200 rounded-[7px] px-4 py-2.5 text-pink-900 text-sm outline-none focus:border-pink-400 capitalize"
              >
              <option value="">All Statuses</option>
              <option value="borrowed">Borrowed</option>
              <option value="returned">Returned</option>
            </select>

            <button
              onClick={() => navigate("/borrow/create")}
              className="flex items-center gap-2 bg-pink-500 text-white rounded-[7px] px-4 py-2.5 text-sm font-semibold hover:bg-pink-600"
            >
            <Plus size={16} />
              Borrow Book
            </button>
            </div>
        </div>

        <div className="bg-white border border-pink-100 rounded-xl overflow-hidden shadow-sm shadow-pink-100/50">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-pink-100">
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Book</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Borrower</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Phone</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Due Date</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Return Date</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Status</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBorrows.map((value, i) => (
                <tr key={i} className="border-b border-pink-100 last:border-0">
                  <td className="text-pink-900 text-sm px-5 py-3.5 font-medium">{value.bookTitle}</td>
                  <td className="text-pink-700/70 text-sm px-5 py-3.5">{value.borrowerName}</td>
                  <td className="text-pink-700/70 text-sm px-5 py-3.5">{value.borrowerPhone}</td>
                  <td className="text-pink-700/70 text-sm px-5 py-3.5">
                    {new Date(value.dueDate).toLocaleDateString()}
                  </td>
                  <td className="text-pink-700/70 text-sm px-5 py-3.5">
                    {value.returnedDate ? new Date(value.returnedDate).toLocaleDateString() : "—"}
                  </td>
                  <td className={`text-sm px-5 py-3.5 capitalize font-medium ${statusColor[value.status]}`}>
                    {value.status}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      {value.status === "borrowed" && (
                        <button
                          onClick={() => handleReturn(value)}
                          aria-label="Return"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-pink-600 border border-pink-200 transition-colors hover:bg-pink-50"
                        >
                          <Undo2 size={13} strokeWidth={2} />
                          Return
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ReadAllBorrow