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

export const getEmployees = () => {
  return JSON.parse(localStorage.getItem('employees')) || [];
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
