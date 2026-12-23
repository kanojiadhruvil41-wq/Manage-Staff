import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveEmployee } from '../db/storage';

const Create = () => {
  const [name, setName] = useState('');
  const [salary, setSalary] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !salary) return;

    saveEmployee(name.trim(), salary); // Transfers name & salary to storage.js
    navigate('/'); // Goes back to Home page
  };

  return (
    <div className="w-full max-w-lg ">
        <button className="text-emerald-400 text-3xl  hover:text-emerald-300 transition-colors" onClick={() => navigate('/')}>
          &larr; 
        </button>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          className="bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors rounded-xl px-4 py-3 text-slate-100"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Salary"
          className="bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors rounded-xl px-4 py-3 text-slate-100"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
        <button
          type="submit"
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold py-3 rounded-xl"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default Create;
