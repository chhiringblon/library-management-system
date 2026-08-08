import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../Navbar';

const UpdateProfile = () => {
    const userId = localStorage.getItem("userId");
    const navigate = useNavigate();
    let [name, setName] = useState("");
    let [email, setEmail] = useState("");
    let [phone, setPhone] = useState("");
    let [role, setRole] = useState("");

    let getProfile = async () => {
      let result = await axios({
        url: `http://localhost:8000/user/profile/${userId}`,
        method: "get",
      });
      let data = result.data.result;
      setName(data.name);
      setEmail(data.email);
      setPhone(data.phone);
      setRole(data.role);
    }

    useEffect(() => {
      getProfile();
    }, [])

    let handleSubmit = async (e) => {
        e.preventDefault();
        let data = { name, email, phone };

        try{
          await axios({
            url:`http://localhost:8000/user/profile/${userId}`,
            method:"patch",
            data: data,
          });

          toast.success("Profile Updated Successfully");
          navigate("/user/profile");

        } catch (error) {
          toast.error(error.response.data.message);
        }
    }

    return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Navbar />
      <div className="px-8 py-10 max-w-3xl mx-auto">
        <h1 className="text-pink-900 text-2xl font-bold mb-1.5">Edit Profile</h1>
        <p className="text-pink-700/70 text-sm mb-8">Update your account details.</p>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-pink-100 rounded-xl p-6 w-full shadow-sm shadow-pink-100/50"
        >
          <div className="grid grid-cols-2 gap-6 mb-5">
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400"
              />
            </div>
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Role</label>
              <p className="text-pink-900 text-sm px-3.5 py-2.5 capitalize">{role}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400"
              />
            </div>
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors focus:border-pink-400"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/user/profile")}
              className="bg-white border border-pink-200 text-pink-700 rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-pink-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-pink-500 text-white rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-transform hover:bg-pink-600 active:scale-[0.98]"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UpdateProfile