import React, { useState, useRef, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getEmployees, addEmployeeCredit } from '../db/storage';


const Info = () => {
  const { id } = useParams();
  const [note, setNote] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const textareaRef = useRef(null);
  const [showCreditBox, setShowCreditBox] = useState(false);
  const [creditAmount, setCreditAmount] = useState('');
  const [employees, setEmployees] = useState([]);

  const handleAddCredit = (e) => {
  e.preventDefault();
  const amount = Number(creditAmount);
  if (!amount || amount <= 0) return;

  const updatedList = addEmployeeCredit(id, amount);
  setEmployees(updatedList);
  setCreditAmount('');
  setShowCreditBox(false);
};

  
  
    useEffect(() => {
      setEmployees(getEmployees());
    }, []);

    const employee = employees.find((emp) => emp.id === id);

if (!employee) {
  return <div className="text-slate-400">Loading...</div>;
}

const toPay = employee.salary - employee.credited;


  const handleStartOrContinue = () => {
    setHasStarted(true);
    setIsEditing(true);

    // Focus textarea and move cursor to the end of existing text
    setTimeout(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    }, 0);
  };

  return (
    <div className="w-full max-w-lg text-slate-100">
      {/* Back Navigation */}
      <Link
        to="/"
        className="inline-flex items-center text-sm text-slate-400 hover:text-slate-200 mb-4 transition-colors"
      >
        ← Back to Staff
      </Link>

      {/* Summary Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4">
        <h2 className="text-slate-100 font-semibold text-xl">{employee.name}</h2>
        <p className="text-slate-400 text-sm mt-1">Salary: ₹{employee.salary.toLocaleString()}</p>

        <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-800">
          <div>
            <span className="text-xs text-slate-400 block">Credited</span>
            <span className="text-emerald-400 font-medium text-base">₹{employee.credited.toLocaleString()}</span>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 block">To pay</span>
            <span className="text-amber-400 font-semibold text-base">₹{toPay.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Add Credit Button & Form (Between Summary Card and Details) */}
      <div className="my-4">
        {!showCreditBox ? (
          <button
            onClick={() => setShowCreditBox(true)}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm py-3 rounded-xl transition-colors cursor-pointer"
          >
            Credit
          </button>
        ) : (
          <form
            onSubmit={handleAddCredit}
            className="flex gap-2 bg-slate-900 border border-slate-800 p-3 rounded-xl"
          >
            <input
              type="number"
              min="1"
              placeholder="Enter amount (₹)"
              value={creditAmount}
              onChange={(e) => setCreditAmount(e.target.value)}
              autoFocus
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm px-4 py-2 rounded-lg cursor-pointer"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => setShowCreditBox(false)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm px-3 py-2 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
          </form>
        )}
      </div>

      {/* Details / Notes Section */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-medium text-slate-300">Details</h3>
          {hasStarted && isEditing && (
            <button
              onClick={() => setIsEditing(false)}
              className="text-xs bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer"
            >
              Done
            </button>
          )}
        </div>

        {/* Step 1: Button shown before note/textarea is created */}
        {!hasStarted ? (
          <button
            onClick={handleStartOrContinue}
            className="w-full bg-slate-900 border border-dashed border-slate-700 hover:border-emerald-500/60 hover:bg-slate-900/70 text-slate-300 py-4 rounded-xl text-sm font-medium transition-colors cursor-pointer"
          >
            + Add Note
          </button>
        ) : (
          /* Step 2: Textarea created — clicking it anytime lets you continue writing */
          <textarea
            ref={textareaRef}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onClick={handleStartOrContinue}
            readOnly={!isEditing}
            rows={5}
            placeholder="Write payment details or notes here..."
            className={`w-full bg-slate-900 border rounded-xl px-4 py-3 text-sm text-slate-200 leading-relaxed resize-none focus:outline-none transition-colors ${
              isEditing
                ? 'border-emerald-500/70 ring-1 ring-emerald-500/30'
                : 'border-slate-800 hover:border-slate-700 cursor-pointer'
            }`}
          />
        )}
      </div>
    </div>
  );
};

export default Info;
