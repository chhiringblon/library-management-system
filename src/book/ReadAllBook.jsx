import axios from "axios";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../Navbar";

const statusColor = {
  available: "text-emerald-600",
  borrowed: "text-amber-600",
}

const ReadAllBook = () => {
  const [book, setBook] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const getData = async () => {
    let result = await axios({
      url: "http://localhost:8000/book",
      method: "get",
    })
    setBook(result.data.result);
  }

  useEffect(() => {
    getData();
  }, [])

  const filteredBooks = book.filter((item) => {
    if(search === "") return true;
    return item.category.toLowerCase().includes(search.toLowerCase());
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Navbar />
      <div className="px-8 py-10 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-pink-900 text-2xl font-bold mb-1.5">Books</h1>
          </div>
          <div className="flex items-center justify-between space-x-5 mb-6">
            <select
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 bg-white border border-pink-200 rounded-[7px] px-4 py-2.5 text-pink-900 text-sm outline-none focus:border-pink-400 capitalize"
              >
              <option value="">All Categories</option>
              <option value="fiction">Fiction</option>
              <option value="non-fiction">Non-fiction</option>
              <option value="science">Science</option>
              <option value="history">History</option>
              <option value="biography">Biography</option>
              <option value="fantasy">Fantasy</option>
              <option value="technology">Technology</option>
            </select>

            <button
              onClick={() => navigate("/book/create")}
              className="flex items-center gap-2 bg-pink-500 text-white rounded-[7px] px-4 py-2.5 text-sm font-semibold hover:bg-pink-600"
            >
            <Plus size={16} />
              Add Book
            </button>
            </div>
        </div>

        <div className="bg-white border border-pink-100 rounded-xl overflow-hidden shadow-sm shadow-pink-100/50">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-pink-100">
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Title</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Author</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Code</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Category</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3">Status</th>
                <th className="text-pink-700/70 text-xs font-medium uppercase tracking-wide px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((value, i) => (
                <tr key={i} className="border-b border-pink-100 last:border-0">
                  <td className="text-pink-900 text-sm px-5 py-3.5 font-medium">{value.title}</td>
                  <td className="text-pink-700/70 text-sm px-5 py-3.5">{value.author}</td>
                  <td className="text-pink-700/70 text-sm px-5 py-3.5 uppercase">{value.shortCode}</td>
                  <td className="text-pink-700/70 text-sm px-5 py-3.5 capitalize">{value.category}</td>
                  <td className={`text-sm px-5 py-3.5 capitalize font-medium ${statusColor[value.status]}`}>{value.status}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => navigate(`/book/update/${value._id}`)}
                        aria-label="Edit"
                        className="w-7 h-7 flex items-center justify-center rounded-md text-pink-400 transition-colors hover:bg-pink-100 hover:text-pink-700"
                      >
                        <Pencil size={13} strokeWidth={2} />
                      </button>
                      <button
                        onClick={async () => {
                          await axios({
                            url: `http://localhost:8000/book/${value._id}`,
                            method: "delete",
                          })
                          toast.success("Book Deleted Successfully");
                          getData();
                        }}
                        aria-label="Delete"
                        className="w-7 h-7 flex items-center justify-center rounded-md text-pink-400 transition-colors hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={13} strokeWidth={2} />
                      </button>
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

export default ReadAllBook