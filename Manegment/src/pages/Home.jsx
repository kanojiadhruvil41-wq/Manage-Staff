import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from './Card1';
import { getEmployees } from '../db/storage';
import attendanceIcon from '../assets/att2.jpg';
import bookIcon from '../assets/historyicon.jpg'


const Home = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  return (
    <div className="w-full max-w-lg">
      <div className="flex justify-between items-center mb-4">
        <Link
  to="/history"
  title="History"
  className="w-11 h-11 bg-neutral-900 rounded-full border border-neutral-800 hover:border-neutral-600 active:scale-95 transition-all flex items-center justify-center overflow-hidden"
>
  <img
    src={bookIcon}
    alt="History"
    className="w-full h-full object-cover scale-110"
  />
</Link>

        <Link
          to="/create"
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm px-4 py-2 rounded-xl transition-colors"
        >
          + Create Employee
        </Link>
      </div>

      {employees.length === 0 ? (
        <p className="text-slate-400 text-sm text-center mt-6">
          No employees saved yet.
        </p>
      ) : (
        employees.map((emp) => <Card key={emp.id} employee={emp} />)
      )}
     <Link
  to="/attendance"
  className="fixed bottom-6 right-6 w-18 h-18 bg-black rounded-full shadow-lg border border-black hover:border-emerald-500/60 hover:scale-105 active:scale-95 transition-all flex items-center justify-center overflow-hidden"
>
  <img
    src={attendanceIcon}
    alt="Attendance"
    className="w-full h-full object-cover scale-110"
  />
</Link>

    </div>
  );
};

export default Home;
