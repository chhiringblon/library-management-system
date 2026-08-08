import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../Navbar';

const UpdateBook = () => {
    const params = useParams();
    let navigate = useNavigate();
    let [title, setTitle] = useState("");
    let [author, setAuthor] = useState("");
    let [shortCode, setShortCode] = useState("");
    let [category, setCategory] = useState("fiction");

    let getSpecificData = async () => {
      let result = await axios({
        url: `http://localhost:8000/book/${params.id}`,
        method: 'get'
      })
      let data = result.data.result;

      setTitle(data.title);
      setAuthor(data.author);
      setShortCode(data.shortCode);
      setCategory(data.category);
    }

    useEffect(() => {
      getSpecificData();
    }, [])

    let handleSubmit = async (e) => {
        e.preventDefault();
        let data = { title, author, shortCode, category };

        try{
          await axios({
            url:`http://localhost:8000/book/${params.id}`,
            method:"patch",
            data: data,
          });

          toast.success("Book Updated Successfully");
          navigate("/book");

        } catch (error) {
          toast.error(error.response.data.message);
        }
    }

    return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Navbar />
      <div className="px-8 py-10 max-w-3xl mx-auto">
        <h1 className="text-pink-900 text-2xl font-bold mb-1.5">Edit Book</h1>
        <p className="text-pink-700/70 text-sm mb-8">Update this book's details.</p>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-pink-100 rounded-xl p-6 w-full shadow-sm shadow-pink-100/50"
        >
          <div className="grid grid-cols-2 gap-6 mb-5">
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400"
              />
            </div>
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Author</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Short Code</label>
              <input
                type="text"
                value={shortCode}
                onChange={(e) => setShortCode(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400 uppercase"
              />
            </div>
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400 capitalize"
              >
                <option value="fiction">Fiction</option>
                <option value="non-fiction">Non-fiction</option>
                <option value="science">Science</option>
                <option value="history">History</option>
                <option value="biography">Biography</option>
                <option value="fantasy">Fantasy</option>
                <option value="technology">Technology</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/book")}
              className="bg-white border border-pink-200 text-pink-700 rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-pink-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-pink-500 text-white rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-pink-600"
            >
              Update Book
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UpdateBook