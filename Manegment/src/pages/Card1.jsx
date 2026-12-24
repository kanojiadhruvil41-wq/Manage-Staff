import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({ employee }) => {
  const toPay = employee.salary - employee.credited;

  return (
    <div className="bg-neutral-900 border border-slate-800 hover:border-slate-700 transition-colors w-full my-2 px-4 py-3.5 rounded-xl shadow-sm">
      <Link
        to={`/info/${employee.id}`}
        className="flex justify-between items-center w-full"
      >
        <div>
          <h2 className="text-slate-100 font-semibold text-base">
            {employee.name}
          </h2>
          <p className="text-slate-400 text-sm mt-0.5">
            Salary: ₹{employee.salary}
          </p>
        </div>

        <div className="text-right">
          <p className="text-emerald-400 text-sm font-medium">
            Credited: ₹{employee.credited}
          </p>
          <p className="text-amber-400 text-sm font-semibold mt-0.5">
            <span className="text-slate-400 font-normal text-xs">To pay: </span>
            ₹{toPay}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default Card;
