import React, { useState, useRef, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  getEmployees,
  addEmployeeCredit,
  updateEmployee,
  updateEmployeeNote,
  deleteEmployee,
  getAllAttendance
} from '../db/storage';

const Info = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isEditingCalendar, setIsEditingCalendar] = useState(false);
  const [note, setNote] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isEditingNote, setIsEditingNote] = useState(false);
  const textareaRef = useRef(null);

  const [employees, setEmployees] = useState([]);
  const [showCreditBox, setShowCreditBox] = useState(false);
  const [creditAmount, setCreditAmount] = useState('');

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [editSalary, setEditSalary] = useState('');
  const [editCredited, setEditCredited] = useState('');
  const [attendanceMap, setAttendanceMap] = useState(() => getAllAttendance());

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
    return <div className="text-neutral-400">Loading...</div>;
  }

  const toPay = Math.max(employee.salary - employee.credited, 0);

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayDate = now.getDate();
  const monthLabel = now.toLocaleString('default', {
    month: 'short',
    year: 'numeric',
  });

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let presentCount = 0;
  let absentCount = 0;
  const calendarDays = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const status = attendanceMap[dateKey]?.[id] || null;
    if (status === 'present') presentCount++;
    if (status === 'absent') absentCount++;
    calendarDays.push({ day, dateKey, status });
  }

  const handleToggleDay = (dateKey, currentStatus) => {
  if (!isEditingCalendar) return;

  const nextStatus =
    currentStatus === 'present'
      ? 'absent'
      : currentStatus === 'absent'
      ? null
      : 'present';

  const updated = { ...attendanceMap };
  if (!updated[dateKey]) updated[dateKey] = {};

  if (nextStatus) {
    updated[dateKey][id] = nextStatus;
  } else {
    delete updated[dateKey][id];
  }

  localStorage.setItem('attendance', JSON.stringify(updated));
  setAttendanceMap(updated);
};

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
  deleteEmployee(id);
  navigate('/');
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
    className="inline-flex items-center text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
  >
    ← Back to Staff
  </Link>

  <button
    type="button"
    onClick={() => setShowDeleteModal(true)}
    className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
  >
    Remove Employee
  </button>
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
       <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
  {/* Card Header: Name & Salary on Left, Edit Button on Right */}
  <div className="flex justify-between items-start">
    <div>
      <h2 className="text-neutral-100 font-semibold text-xl">
        {employee.name}
      </h2>
      <p className="text-neutral-400 text-sm mt-1">
        Salary: ₹{employee.salary}
      </p>
    </div>

    <button
      type="button"
      onClick={openEditProfile}
      className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-medium px-3 py-1.5 rounded-lg border border-neutral-700 transition-colors cursor-pointer"
    >
      Edit
    </button>
  </div>

  {/* Card Footer: Credited & To pay */}
  <div className="flex justify-between items-center mt-4 pt-3 border-t border-neutral-800">
    <div>
      <span className="text-xs text-neutral-400 block">Credited</span>
      <span className="text-emerald-400 font-medium text-base">
        ₹{employee.credited}
      </span>
    </div>
    <div className="text-right">
      <span className="text-xs text-neutral-400 block">To pay</span>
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


          {/*calander*/}



        <div
  className={`bg-neutral-900 border rounded-xl p-4 mb-4 transition-colors ${
    isEditingCalendar ? 'border-emerald-500/50' : 'border-neutral-800'
  }`}
>
  <div className="flex justify-between items-center mb-3">
    <div>
      <h3 className="text-neutral-100 font-semibold text-sm">
        Attendance - {monthLabel}
      </h3>
      {isEditingCalendar && (
        <p className="text-[11px] text-emerald-400">Tap dates to toggle</p>
      )}
    </div>

    <div className="flex items-center gap-2 text-xs font-medium">
      <span className="bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-md">
        P: {presentCount}
      </span>
      <span className="bg-rose-500/15 text-rose-400 px-2 py-0.5 rounded-md">
        A: {absentCount}
      </span>

      <button
        type="button"
        onClick={() => setIsEditingCalendar(!isEditingCalendar)}
        className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
          isEditingCalendar
            ? 'bg-emerald-500 hover:bg-emerald-400 text-neutral-950'
            : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700'
        }`}
      >
        {isEditingCalendar ? 'Save' : 'Edit'}
      </button>
    </div>
  </div>

  <div className="grid grid-cols-7 text-center text-[11px] text-neutral-500 mb-1.5">
    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
      <span key={idx}>{d}</span>
    ))}
  </div>

  <div className="grid grid-cols-7 gap-y-1.5 text-center text-xs">
    {calendarDays.map((item, idx) => {
      if (!item) return <span key={idx} />;
      const isToday = item.day === todayDate;
      let badgeStyle = 'text-neutral-400';

      if (item.status === 'present') {
        badgeStyle = 'bg-emerald-500/20 text-emerald-400 font-semibold';
      } else if (item.status === 'absent') {
        badgeStyle = 'bg-rose-500/20 text-rose-400 font-semibold';
      }

      return (
        <div key={idx} className="flex justify-center">
          <button
            type="button"
            disabled={!isEditingCalendar}
            onClick={() => handleToggleDay(item.dateKey, item.status)}
            className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${badgeStyle} ${
              isEditingCalendar
                ? 'cursor-pointer hover:ring-1 hover:ring-neutral-500'
                : 'cursor-default'
            } ${isToday ? 'ring-1 ring-neutral-300 text-neutral-100' : ''}`}
          >
            {item.day}
          </button>
        </div>
      );
    })}
  </div>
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
      {showDeleteModal && (
  <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center px-4">
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 w-full max-w-sm shadow-xl">
      <p className="text-neutral-200 text-sm leading-relaxed mb-5">
        Are you want delete this employee?
      </p>

      <div className="flex justify-end gap-2.5">
        <button
          type="button"
          onClick={() => setShowDeleteModal(false)}
          className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleDeleteProfile}
          className="bg-rose-500 hover:bg-rose-400 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
};


export default Info;