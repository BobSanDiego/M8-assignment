// ==========================================
// M8 Assignment - Part 2 (Employee Manager)
// ==========================================

// --- INITIAL DATA OR STORED DATA ---
let employees = [];

// Check storage first
if (localStorage.getItem("employees")) {
  employees = JSON.parse(localStorage.getItem("employees"));
} else {
  // Load initial 5 employees
  employees = [
    [12345678, "Bob Martin", 4321, "bob@example.com", "Engineering"],
    [23456789, "Sarah Jones", 9876, "sarah@example.com", "Marketing"],
    [34567890, "James Lee", 2468, "james@example.com", "QA"],
    [45678901, "Emma Stone", 1357, "emma@example.com", "Administrative"],
    [56789012, "John Carter", 8642, "john@example.com", "Sales"],
  ];
  localStorage.setItem("employees", JSON.stringify(employees));
}

// --- GET DOM ELEMENTS ---
const form = document.getElementById("addForm");
const empTable = document.getElementById("empTable");
const empCount = document.getElementById("empCount");

// --- BUILD THE EMPLOYEE GRID ---
function buildGrid() {
  // 1. Remove existing tbody
  const oldTbody = empTable.querySelector("tbody");
  oldTbody.remove();

  // 2. Create a fresh tbody
  const newTbody = document.createElement("tbody");

  // 3. Loop through employees and build rows
  for (let emp of employees) {
    let row = document.createElement("tr");

    row.innerHTML = `
            <td>${emp[0]}</td>
            <td>${emp[1]}</td>
            <td>${emp[2]}</td>
            <td>${emp[3]}</td>
            <td>${emp[4]}</td>
            <td><button class="btn btn-sm btn-danger delete">X</button></td>
        `;

    newTbody.appendChild(row);
  }

  // 4. Attach new tbody to table
  empTable.appendChild(newTbody);

  // 5. Update count
  empCount.textContent = `(${employees.length})`;

  // 6. Store in localStorage
  localStorage.setItem("employees", JSON.stringify(employees));
}

// Build grid on page load
buildGrid();

// --- ADD EMPLOYEE ---
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get user input
  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const ext = document.getElementById("extension").value;
  const email = document.getElementById("email").value;
  const dept = document.getElementById("department").value;

  // Create new employee array
  const newEmp = [Number(id), name, Number(ext), email, dept];

  // Push into employees array
  employees.push(newEmp);

  // Rebuild grid
  buildGrid();

  // Reset form
  form.reset();

  // Focus on ID
  document.getElementById("id").focus();
});

// --- DELETE EMPLOYEE ---
empTable.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete")) return;

  if (confirm("Are you sure you want to delete this employee?")) {
    // Determine which row was clicked
    const row = e.target.parentElement.parentElement;
    const index = row.rowIndex - 1; // subtract header row

    // Remove employee
    employees.splice(index, 1);

    // Rebuild grid
    buildGrid();
  }
});
