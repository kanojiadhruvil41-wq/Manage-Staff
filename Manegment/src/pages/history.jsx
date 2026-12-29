import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMonthlyHistory, getAllAttendance } from '../db/storage';

const History = () => {
  const [archives, setArchives] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [attendanceMap, setAttendanceMap] = useState({});

  useEffect(() => {
    const data = getMonthlyHistory();
    setArchives(data);
    setAttendanceMap(getAllAttendance());

    if (data.length > 0) {
      setSelectedMonth(data[0].month);
    }
  }, []);

  const formatMonthLabel = (monthKey) => {
    const [year, month] = monthKey.split('-');
    const date = new Date(Number(year), Number(month) - 1, 1);
    return date.toLocaleString('default', { month: 'short', year: 'numeric' });
  };

  const currentArchive = archives.find((item) => item.month === selectedMonth);

  // If an employee card was clicked, show their full archived detail page for that month
  if (selectedEmployee && selectedMonth) {
    const [yearStr, monthStr] = selectedMonth.split('-');
    const year = Number(yearStr);
    const month = Number(monthStr) - 1;
    const monthLabel = formatMonthLabel(selectedMonth);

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
      const status = attendanceMap[dateKey]?.[selectedEmployee.id] || null;
      if (status === 'present') presentCount++;
      if (status === 'absent') absentCount++;
      calendarDays.push({ day, status });
    }

    return (
      <div className="w-full max-w-lg text-neutral-100 pb-8">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-4">
          <button
            type="button"
            onClick={() => setSelectedEmployee(null)}
            className="inline-flex items-center text-sm text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
          >
            ← Back to {monthLabel}
          </button>

          <span className="text-xs bg-neutral-900 border border-neutral-800 text-neutral-400 px-3 py-1 rounded-lg">
            Archived
          </span>
        </div>

        {/* Past Month Attendance Calendar */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-neutral-100 font-semibold text-sm">
              Attendance - {monthLabel}
            </h3>
            <div className="flex gap-2 text-xs font-medium">
              <span className="bg-emerald-500/15 text-emerald-400 px-2.5 py-0.5 rounded-md">
                P: {presentCount}
              </span>
              <span className="bg-rose-500/15 text-rose-400 px-2.5 py-0.5 rounded-md">
                A: {absentCount}
              </span>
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
              let badgeStyle = 'text-neutral-400';
              if (item.status === 'present') {
                badgeStyle = 'bg-emerald-500/20 text-emerald-400 font-semibold';
              } else if (item.status === 'absent') {
                badgeStyle = 'bg-rose-500/20 text-rose-400 font-semibold';
              }

              return (
                <div key={idx} className="flex justify-center">
                  <span
                    className={`w-7 h-7 flex items-center justify-center rounded-full ${badgeStyle}`}
                  >
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Past Month Salary Summary Card */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-4">
          <h2 className="text-neutral-100 font-semibold text-xl">
            {selectedEmployee.name}
          </h2>
          <p className="text-neutral-400 text-sm mt-1">
            Salary: ₹{selectedEmployee.salary}
          </p>

          <div className="flex justify-between items-center mt-4 pt-3 border-t border-neutral-800">
            <div>
              <span className="text-xs text-neutral-400 block">Credited</span>
              <span className="text-emerald-400 font-medium text-base">
                ₹{selectedEmployee.credited}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-neutral-400 block">To pay</span>
              <span className="text-amber-400 font-semibold text-base">
                ₹{selectedEmployee.toPay}
              </span>
            </div>
          </div>
        </div>

        {/* Past Month Saved Details / Notes */}
        <div>
          <h3 className="text-sm font-medium text-neutral-200 mb-2">
            Details ({monthLabel})
          </h3>
          <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3.5 text-sm text-neutral-300 leading-relaxed whitespace-pre-line min-h-[100px]">
            {selectedEmployee.note
              ? selectedEmployee.note
              : 'No notes recorded for this month.'}
          </div>
        </div>
      </div>
    );
  }

  // Default View: Month Selector Pills + Home-Style Employee Cards
  return (
    <div className="w-full max-w-lg text-neutral-100 pb-8">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-4">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
        >
          ← Back to Staff
        </Link>

        <h1 className="text-neutral-100 font-semibold text-base">
          Monthly History
        </h1>
      </div>

      {archives.length === 0 ? (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center text-neutral-400 text-sm">
          No archived months yet. Previous month records automatically appear
          here on the 1st of each month.
        </div>
      ) : (
        <>
          {/* Month Selector Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-2">
            {archives.map((item) => {
              const isActive = item.month === selectedMonth;
              return (
                <button
                  key={item.month}
                  type="button"
                  onClick={() => {
                    setSelectedMonth(item.month);
                    setSelectedEmployee(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-neutral-950'
                      : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  {formatMonthLabel(item.month)}
                </button>
              );
            })}
          </div>

          {/* Exact Home-Style Employee Cards */}
          <div>
            {currentArchive?.employees.map((emp) => (
              <div
                key={emp.id}
                onClick={() => setSelectedEmployee(emp)}
                className="bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-colors w-full my-2 px-4 py-3.5 rounded-xl shadow-sm flex justify-between items-center cursor-pointer"
              >
                <div>
                  <h2 className="text-neutral-100 font-semibold text-base">
                    {emp.name}
                  </h2>
                  <p className="text-neutral-400 text-sm mt-0.5">
                    Salary: ₹{emp.salary}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-emerald-400 text-sm font-medium">
                    Credited: ₹{emp.credited}
                  </p>
                  <p className="text-amber-400 text-sm font-semibold mt-0.5">
                    <span className="text-neutral-400 font-normal text-xs">
                      To pay:{' '}
                    </span>
                    ₹{emp.toPay}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default History;
