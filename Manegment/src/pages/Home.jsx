import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from './Card1';
import { getEmployees } from '../db/storage';

const Home = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  return (
    <div className="w-full max-w-lg">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-slate-100 font-semibold text-lg">Staff List</h1>
        <Link
          to="/create"
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm px-4 py-2 rounded-xl transition-colors"
        >
          + Create Profile
        </Link>
      </div>

      {employees.length === 0 ? (
        <p className="text-slate-400 text-sm text-center mt-6">
          No employees saved yet.
        </p>
      ) : (
        employees.map((emp) => <Card key={emp.id} employee={emp} />)
      )}
    </div>
  );
};

export default Home;
