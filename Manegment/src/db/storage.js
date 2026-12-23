export const saveEmployee = (name, salary) => {
  const existing = JSON.parse(localStorage.getItem('employees')) || [];
  const newEmployee = {
    id: Date.now().toString(),
    name,
    salary: Number(salary),
    credited: 0,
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
