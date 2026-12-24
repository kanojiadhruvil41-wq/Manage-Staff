import React, { useState, useRef, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  getEmployees,
  addEmployeeCredit,
  updateEmployee,
  updateEmployeeNote,
  deleteEmployee,
} from '../db/storage';

const Info = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isEditingNote, setIsEditingNote] = useState(false);
  const textareaRef = useRef(null);

  const [employees, setEmployees] = useState([]);
  const [showCreditBox, setShowCreditBox] = useState(false);
  const [creditAmount, setCreditAmount] = useState('');

  // Edit profile states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [editSalary, setEditSalary] = useState('');
  const [editCredited, setEditCredited] = useState('');

  useEffect(() => {
    const list = getEmployees();
    setEmployees(list);

    const found = list.find((emp) => emp.id === id);
    if (found && found.note) {
      setNote(found.note);
      setHasStarted(true);
    }
  }, [id]);

  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return <div className="text-slate-400">Loading...</div>;
  }

  const toPay = employee.salary - employee.credited

  const openEditProfile = () => {
    setEditName(employee.name);
    setEditSalary(employee.salary);
    setEditCredited(employee.credited);
    setIsEditingProfile(true);
    setShowCreditBox(false);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!editName.trim()) return;

    const updatedList = updateEmployee(id, {
      name: editName.trim(),
      salary: editSalary,
      credited: editCredited,
    });
    setEmployees(updatedList);
    setIsEditingProfile(false);
  };

  const handleDeleteProfile = () => {
    if (window.confirm(`Delete ${employee.name}'s profile?`)) {
      deleteEmployee(id);
      navigate('/');
    }
  };

  const handleAddCredit = (e) => {
    e.preventDefault();
    const amount = Number(creditAmount);
    if (!amount || amount <= 0) return;

    const updatedList = addEmployeeCredit(id, amount);
    setEmployees(updatedList);
    setCreditAmount('');
    setShowCreditBox(false);
  };

  const handleNoteChange = (e) => {
    const value = e.target.value;
    setNote(value);
    updateEmployeeNote(id, value);
  };

  const handleStartOrContinueNote = () => {
    setHasStarted(true);
    setIsEditingNote(true);
    setTimeout(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    }, 0);
  };

  const handleDoneNote = () => {
    setIsEditingNote(false);
    updateEmployeeNote(id, note);
  };

  return (
    <div className="w-full max-w-lg text-slate-100">
      {/* Top Bar: Back on Left, Edit on Right */}
      <div className="flex justify-between items-center mb-4">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-slate-400 hover:text-slate-200 transition-colors"
        >
          ← Back to Staff
        </Link>

        {!isEditingProfile && (
          <button
            onClick={openEditProfile}
            className="bg-neutral-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-700 transition-colors cursor-pointer"
          >
            Edit
          </button>
        )}
      </div>

      {/* Summary Card OR Inline Edit Form */}
      {isEditingProfile ? (
        <form
          onSubmit={handleSaveProfile}
          className="bg-neutral-900 border border-slate-700 rounded-xl p-4 space-y-3"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-200">
              Edit Employee Details
            </h3>
            <button
              type="button"
              onClick={handleDeleteProfile}
              className="text-xs text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer"
            >
              Delete
            </button>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Name</label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full bg-neutral-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Salary (₹)
              </label>
              <input
                type="number"
                min="0"
                required
                value={editSalary}
                onChange={(e) => setEditSalary(e.target.value)}
                className="w-full bg-neutral-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Credited (₹)
              </label>
              <input
                type="number"
                min="0"
                required
                value={editCredited}
                onChange={(e) => setEditCredited(e.target.value)}
                className="w-full bg-neutral-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm py-2 rounded-lg transition-colors cursor-pointer"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setIsEditingProfile(false)}
              className="bg-neutral-800 hover:bg-slate-700 text-slate-300 text-sm px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-neutral-900 border border-slate-800 rounded-xl p-4">
          <h2 className="text-slate-100 font-semibold text-xl">
            {employee.name}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Salary: ₹{employee.salary}
          </p>

          <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-800">
            <div>
              <span className="text-xs text-slate-400 block">Credited</span>
              <span className="text-emerald-400 font-medium text-base">
                ₹{employee.credited}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">To pay</span>
              <span className="text-amber-400 font-semibold text-base">
                ₹{toPay}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Add Credit Button (Between Summary Card and Details) */}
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
            className="flex gap-2 bg-neutral-900 border border-slate-800 p-3 rounded-xl"
          >
            <input
              type="number"
              min="1"
              placeholder="Enter amount (₹)"
              value={creditAmount}
              onChange={(e) => setCreditAmount(e.target.value)}
              autoFocus
              className="flex-1 bg-neutral-900 border border-slate-700 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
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
              className="bg-neutral-800 hover:bg-slate-700 text-slate-300 text-sm px-3 py-2 rounded-lg cursor-pointer"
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
          {hasStarted && isEditingNote && (
            <button
              onClick={handleDoneNote}
              className="text-xs bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer"
            >
              Done
            </button>
          )}
        </div>

        {!hasStarted ? (
          <button
            onClick={handleStartOrContinueNote}
            className="w-full bg-neutral-900 border border-dashed border-slate-700 hover:border-emerald-500/60 hover:bg-neutral-900/70 text-slate-300 py-4 rounded-xl text-sm font-medium transition-colors cursor-pointer"
          >
            + Add Note
          </button>
        ) : (
                   <textarea
            ref={textareaRef}
            value={note}
            onChange={handleNoteChange}
            onClick={handleStartOrContinueNote}
            readOnly={!isEditingNote}
            rows={5}
            placeholder="Write payment details or notes here..."
            className={`w-full bg-neutral-900 border rounded-xl px-4 py-3 text-sm text-slate-200 leading-relaxed resize-none focus:outline-none transition-colors ${
              isEditingNote
                ? 'border-emerald-100/70 ring-1 ring-emerald-500/30'
                : 'border-slate-800 hover:border-slate-700 cursor-pointer'
            }`}
          />
        )}
      </div>
    </div>
  );
};

export default Info;