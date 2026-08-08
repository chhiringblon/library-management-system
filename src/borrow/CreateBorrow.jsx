import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../Navbar';

const CreateBorrow = () => {
    let navigate = useNavigate();
    let [books, setBooks] = useState([]);
    let [bookId, setBookId] = useState("");
    let [borrowerName, setBorrowerName] = useState("");
    let [borrowerPhone, setBorrowerPhone] = useState("");
    let [dueDate, setDueDate] = useState("");

    let getBooks = async () => {
      let result = await axios({
        url: "http://localhost:8000/book",
        method: "get",
      });
      let availableOnly = result.data.result.filter((b) => b.status === "available");
      setBooks(availableOnly);
    }

    useEffect(() => {
      getBooks();
    }, [])

    let handleSubmit = async (e) => {
        e.preventDefault();

        let selected = books.find((b) => b._id === bookId);
        if (!selected) {
          toast.error("Please select a book");
          return;
        }

        let data = {
          bookId: selected._id,
          bookTitle: selected.title,
          borrowerName,
          borrowerPhone,
          dueDate,
        };

        try{
          await axios({
            url:"http://localhost:8000/borrow",
            method:"post",
            data: data,
          });

          await axios({
            url: `http://localhost:8000/book/${selected._id}`,
            method: "patch",
            data: { status: "borrowed" },  // Yo part ma chai automatically status change vaxa from available
          });

          toast.success("Book Borrowed Successfully");
          navigate("/borrow");

        } catch (error) {
          toast.error(error.response.data.message);
        }
    }

    return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Navbar />
      <div className="px-8 py-10 max-w-3xl mx-auto">
        <h1 className="text-pink-900 text-2xl font-bold mb-1.5">Borrow a Book</h1>
        <p className="text-pink-700/70 text-sm mb-8">Record a new book borrow.</p>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-pink-100 rounded-xl p-6 w-full shadow-sm shadow-pink-100/50"
        >
          <div className="mb-5">
            <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Book</label>
            <select
              value={bookId}
              onChange={(e) => setBookId(e.target.value)}
              className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400"
            >
              <option value="">Select a book</option>
              {books.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.title} — {b.author}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-5">
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Borrower Name</label>
              <input
                type="text"
                placeholder="Jane Doe"
                value={borrowerName}
                onChange={(e) => setBorrowerName(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors placeholder:text-pink-300 focus:border-pink-400"
              />
            </div>
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Borrower Phone</label>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={borrowerPhone}
                onChange={(e) => setBorrowerPhone(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors placeholder:text-pink-300 focus:border-pink-400"
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/borrow")}
              className="bg-white border border-pink-200 text-pink-700 rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-pink-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-pink-500 text-white rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-pink-600"
            >
              Borrow Book
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateBorrow