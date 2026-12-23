import React from 'react';
import { Link } from 'react-router-dom';

const CreateButton = () => {
  return (
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-slate-100 font-semibold text-lg">Staff List</h1>
                <Link
                  to="/create"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm px-4 py-2 rounded-xl transition-colors"
                >
                  + Create Profile
                </Link>
              </div>
  );
}

export default CreateButton;
