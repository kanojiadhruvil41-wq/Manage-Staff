import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  getEmployees,
  saveAttendance,
  getAttendanceByDate,
} from '../db/storage';

const Attendance = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];

  const [selectedDate, setSelectedDate] = useState(today);
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState({});

  useEffect(() => {
    const list = getEmployees();
    setEmployees(list);

    const savedForDate = getAttendanceByDate(selectedDate);
    // Default everyone to 'present' if not yet marked for that date
    const initial = {};
    list.forEach((emp) => {
      initial[emp.id] = savedForDate[emp.id] || 'present';
    });
    setRecords(initial);
  }, [selectedDate]);

  const handleMark = (id, status) => {
    setRecords((prev) => ({ ...prev, [id]: status }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    saveAttendance(selectedDate, records);
    navigate('/');
  };

  const presentCount = Object.values(records).filter(
    (status) => status === 'present'
  ).length;
  const absentCount = Object.values(records).filter(
    (status) => status === 'absent'
  ).length;

  return (
    <div className="w-full max-w-lg text-neutral-100 pb-8">
      {/* Top Bar: Back Link & Date Picker */}
      <div className="flex justify-between items-center mb-4">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
        >
          ← Back to Staff
        </Link>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="bg-neutral-900 border border-neutral-800 focus:border-emerald-500 rounded-xl px-3 py-1.5 text-xs text-neutral-200 focus:outline-none [color-scheme:dark]"
        />
      </div>

      {/* Header & Live Summary Counts */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-4 flex justify-between items-center">
        <div>
          <h1 className="text-neutral-100 font-semibold text-lg">
            Mark Attendance
          </h1>
          <p className="text-neutral-400 text-xs mt-0.5">
            Total Staff: {employees.length}
          </p>
        </div>

        <div className="flex gap-3 text-xs font-medium">
          <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg">
            Present: {presentCount}
          </span>
          <span className="bg-rose-500/15 text-rose-400 border border-rose-500/30 px-2.5 py-1 rounded-lg">
            Absent: {absentCount}
          </span>
        </div>
      </div>

      {/* Employee Attendance List */}
      {employees.length === 0 ? (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center text-neutral-400 text-sm">
          No staff profiles found. Add employees on the Home screen first.
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-2.5">
          {employees.map((emp) => {
            const status = records[emp.id] || 'present';
            return (
              <div
                key={emp.id}
                className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3.5 flex justify-between items-center"
              >
                <div>
                  <h2 className="text-neutral-100 font-semibold text-base">
                    {emp.name}
                  </h2>
                  <p className="text-neutral-400 text-xs mt-0.5">
                    Salary: ₹{emp.salary}
                  </p>
                </div>

                {/* Present / Absent Toggle Buttons */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleMark(emp.id, 'present')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      status === 'present'
                        ? 'bg-emerald-500 text-neutral-950'
                        : 'bg-neutral-950 text-neutral-400 border border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    Present
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMark(emp.id, 'absent')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      status === 'absent'
                        ? 'bg-rose-500 text-white'
                        : 'bg-neutral-950 text-neutral-400 border border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            );
          })}

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold text-sm py-3 rounded-xl transition-colors cursor-pointer mt-4"
          >
            Save Attendance
          </button>
        </form>
      )}
    </div>
  );
};

export default Attendance;
