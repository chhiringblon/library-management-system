import axios from 'axios';
import { Pencil } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../Navbar';

const ReadProfile = () => {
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

    return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Navbar />
      <div className="px-8 py-10 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-pink-900 text-2xl font-bold mb-1.5">Profile</h1>
            <p className="text-pink-700/70 text-sm">Your account details.</p>
          </div>
          <button
            onClick={() => navigate(`/user/profile/update/${userId}`)}
            className="flex items-center gap-2 bg-white border border-pink-200 text-pink-700 rounded-[7px] px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-pink-50"
          >
            <Pencil size={14} strokeWidth={2} />
            Edit Profile
          </button>
        </div>

        <div className="bg-white border border-pink-100 rounded-xl p-6 w-full shadow-sm shadow-pink-100/50">
          <div className="grid grid-cols-2 gap-6 mb-5">
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Name</label>
              <p className="text-pink-900 text-sm px-3.5 py-2.5">{name}</p>
            </div>
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Role</label>
              <p className="text-pink-900 text-sm px-3.5 py-2.5 capitalize">{role}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Email</label>
              <p className="text-pink-900 text-sm px-3.5 py-2.5">{email}</p>
            </div>
            <div>
              <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">Phone</label>
              <p className="text-pink-900 text-sm px-3.5 py-2.5">{phone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReadProfile