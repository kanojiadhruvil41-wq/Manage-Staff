export const saveEmployee = (name, salary) => {
  const existing = JSON.parse(localStorage.getItem('employees')) || [];
  const newEmployee = {
    id: Date.now().toString(),
    name,
    salary: Number(salary),
    credited: 0,
    note: '',
  };
  localStorage.setItem('employees', JSON.stringify([...existing, newEmployee]));
};

const getCurrentMonthKey = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`; // e.g. "2026-12"
};

export const getEmployees = () => {
  const employees = JSON.parse(localStorage.getItem('employees')) || [];
  const currentMonth = getCurrentMonthKey();
  const savedMonth = localStorage.getItem('active_month');

  // First time running: record current month without wiping existing data
  if (!savedMonth) {
    localStorage.setItem('active_month', currentMonth);
    return employees;
  }

  // On the 1st of a new month (or first open in the new month), archive & reset
  if (savedMonth !== currentMonth) {
    const attendanceMap = JSON.parse(localStorage.getItem('attendance')) || {};
    const monthlyHistory =
      JSON.parse(localStorage.getItem('monthly_history')) || [];

    // 1. Archive previous month's complete snapshot
    if (employees.length > 0) {
      const archivedEmployees = employees.map((emp) => {
        let presentDays = 0;
        let absentDays = 0;

        Object.entries(attendanceMap).forEach(([dateKey, dayRecords]) => {
          if (dateKey.startsWith(savedMonth)) {
            if (dayRecords[emp.id] === 'present') presentDays++;
            if (dayRecords[emp.id] === 'absent') absentDays++;
          }
        });

        return {
          id: emp.id,
          name: emp.name,
          salary: emp.salary,
          credited: emp.credited,
          toPay: Math.max(emp.salary - emp.credited, 0),
          note: emp.note || '',
          presentDays,
          absentDays,
        };
      });

      const archiveEntry = {
        month: savedMonth, // e.g. "2026-12"
        savedAt: new Date().toISOString(),
        employees: archivedEmployees,
      };

      localStorage.setItem(
        'monthly_history',
        JSON.stringify([archiveEntry, ...monthlyHistory])
      );
    }

    // 2. Reset credited & note for the new month
    const resetEmployees = employees.map((emp) => ({
      ...emp,
      credited: 0,
      note: '',
    }));

    localStorage.setItem('employees', JSON.stringify(resetEmployees));
    localStorage.setItem('active_month', currentMonth);
    return resetEmployees;
  }

  return employees;
};

export const addEmployeeCredit = (id, amount) => {
  const existing = JSON.parse(localStorage.getItem('employees')) || [];
  const updated = existing.map((emp) =>
    emp.id === id
      ? { ...emp, credited: Number(emp.credited) + Number(amount) }
      : emp
  );
  localStorage.setItem('employees', JSON.stringify(updated));
  return updated;
};

export const updateEmployee = (id, updatedFields) => {
  const existing = JSON.parse(localStorage.getItem('employees')) || [];
  const updated = existing.map((emp) =>
    emp.id === id
      ? {
          ...emp,
          name: updatedFields.name,
          salary: Number(updatedFields.salary) || 0,
          credited: Number(updatedFields.credited) || 0,
          note: updatedFields.note || '',
        }
      : emp
  );
  localStorage.setItem('employees', JSON.stringify(updated));
  return updated;
};

export const updateEmployeeNote = (id, note) => {
  const existing = JSON.parse(localStorage.getItem('employees')) || [];
  const updated = existing.map((emp) =>
    emp.id === id ? { ...emp, note } : emp
  );
  localStorage.setItem('employees', JSON.stringify(updated));
  return updated;
};

export const deleteEmployee = (id) => {
  const existing = JSON.parse(localStorage.getItem('employees')) || [];
  const updated = existing.filter((emp) => emp.id !== id);
  localStorage.setItem('employees', JSON.stringify(updated));
  return updated;
};

export const saveAttendance = (date, records) => {
  const existing = JSON.parse(localStorage.getItem('attendance')) || {};
  existing[date] = records;
  localStorage.setItem('attendance', JSON.stringify(existing));
};

export const getAttendanceByDate = (date) => {
  const existing = JSON.parse(localStorage.getItem('attendance')) || {};
  return existing[date] || {};
};

export const getAllAttendance = () => {
  return JSON.parse(localStorage.getItem('attendance')) || {};
};


// Helper to read all archived months later for /history
export const getMonthlyHistory = () => {
  return JSON.parse(localStorage.getItem('monthly_history')) || [];
};
