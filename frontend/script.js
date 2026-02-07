async function fetchEmployees() {
  const name = document.getElementById("nameInput").value;
  const role = document.getElementById("roleInput").value;
  const salary = document.getElementById("salaryInput").value;

  const apiBaseUrl = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000' 
    : window.location.origin;
  let url = apiBaseUrl + "/api/employees?";

  if (name) url += `name=${encodeURIComponent(name)}&`;
  if (role) url += `role=${encodeURIComponent(role)}&`;
  if (salary) url += `salary=${encodeURIComponent(salary)}&`;

  const res = await fetch(url);
  const data = await res.json();

  const list = document.getElementById("employeeList");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = `
      <div>
        <p class="text-white text-6xl font-bold">NO EMPLOYEES FOUND</p>
      </div>
    `;
    return;
  }

  data.forEach(emp => {
    const card = document.createElement("div");
    card.className = "bg-white shadow p-4 rounded";
    card.innerHTML = `
      <h2 class="font-bold text-lg">${emp.name}</h2>
      <p>Role: ${emp.role}</p>
      <p>Salary: ${emp.salary}</p>
    `;
    list.appendChild(card);
  });
}