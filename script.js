function addTask() {
  let taskInput = document.getElementById("taskInput").value;
  let dueDate = document.getElementById("dueDate").value;

  if (!taskInput) return alert("Please enter a task!");

  let table = document.getElementById("taskList");
  
  if (table.rows[0].cells[0].innerText === "No task found") {
    table.innerHTML = "";
  }

  let row = table.insertRow();
  row.insertCell(0).innerText = taskInput;
  row.insertCell(1).innerText = dueDate || "-";
  row.insertCell(2).innerText = "Pending";
  row.insertCell(3).innerHTML = `<button onclick="deleteTask(this)">Delete</button>`;
  
  document.getElementById("taskInput").value = "";
  document.getElementById("dueDate").value = "";
}

function deleteTask(btn) {
  let row = btn.parentNode.parentNode;
  row.parentNode.removeChild(row);

  let table = document.getElementById("taskList");
  if (table.rows.length === 0) {
    table.innerHTML = `<tr><td colspan="4">No task found</td></tr>`;
  }
}

function deleteAll() {
  document.getElementById("taskList").innerHTML = `<tr><td colspan="4">No task found</td></tr>`;
}

function filterTasks() {
  alert("Filter belum diimplementasi");
}
