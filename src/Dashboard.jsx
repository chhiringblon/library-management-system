import axios from "axios";
import { BookCheck, BookOpen, Clock, Star } from "lucide-react";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";

const Dashboard = () => {
  const [totalBooks, setTotalBooks] = useState(0);
  const [availableBooks, setAvailableBooks] = useState(0);
  const [borrowedBooks, setBorrowedBooks] = useState(0);
  const [topBookName, setTopBookName] = useState("—");
  const [topBookCount, setTopBookCount] = useState(0);

  const getStats = async () => {
    try {
      const bookRes = await axios({ url: "http://localhost:8000/book", method: "get" });
      const books = bookRes.data.result;

      const borrowRes = await axios({ url: "http://localhost:8000/borrow", method: "get" });
      const borrows = borrowRes.data.result;

      setTotalBooks(books.length);
      setAvailableBooks(books.filter((b) => b.status === "available").length);
      setBorrowedBooks(books.filter((b) => b.status === "borrowed").length);

      const borrowCounts = {};
      borrows.forEach((record) => {
        borrowCounts[record.bookTitle] = (borrowCounts[record.bookTitle] || 0) + 1;
      });

      const borrowEntries = Object.entries(borrowCounts);
      if (borrowEntries.length > 0) {
        const [bestTitle, bestCount] = borrowEntries.reduce((best, current) =>
          current[1] > best[1] ? current : best
        );
        setTopBookName(bestTitle);
        setTopBookCount(bestCount);
      } else {
        setTopBookName("—");
        setTopBookCount(0);
      }

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getStats();
  }, []);

  const STATS = [
    {
      label: "Total Books",
      value: String(totalBooks),
      sub: "in the library",
      icon: BookOpen,
    },
    {
      label: "Available Books",
      value: String(availableBooks),
      sub: "ready to borrow",
      icon: BookCheck,
    },
    {
      label: "Currently Borrowed",
      value: String(borrowedBooks),
      sub: "out on loan",
      icon: Clock,
    },
    {
      label: "Most Popular Book",
      value: String(topBookName),
      sub: `${topBookCount} times borrowed`,
      icon: Star,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Navbar />
      <div className="px-8 py-10 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-pink-900 text-2xl font-bold mb-1.5">
            Welcome to Project LMS
          </h1>
          <p className="text-pink-700/70 text-sm">
            Here's what's happening in the library.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(({ label, value, sub, icon: Icon }) => (
            <div
              key={label}
              className="bg-white border border-pink-100 rounded-xl p-5 flex flex-col gap-3 shadow-sm shadow-pink-100/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-pink-700/70 text-[13px] font-medium">
                  {label}
                </span>
                <div className="w-8 h-8 rounded-md bg-pink-100 flex items-center justify-center text-pink-600">
                  <Icon size={16} strokeWidth={2} />
                </div>
              </div>
              <div>
                <div className="text-pink-900 text-2xl font-bold leading-tight">
                  {value}
                </div>
                <div className="text-pink-700/60 text-xs mt-1">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;