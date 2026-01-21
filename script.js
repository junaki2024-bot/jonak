/*TAB / SIDEBAR NAVIGATION   */
const tabs = document.querySelectorAll(".sidebar nav ul li");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
    tab.addEventListener("click", e => {
        e.preventDefault();
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const target = tab.querySelector("a").getAttribute("href").substring(1);
        tabContents.forEach(tc => {
            tc.classList.toggle("active", tc.id === target);
        });
    });
});

/*  RENDER FUNCTIONS*/
function renderStudents() {
    const tbody = document.querySelector("#students-table tbody");
    tbody.innerHTML = "";

    students.forEach(s => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.room}</td>
      <td>${s.phone}</td>
      <td>${s.gender}</td>
      <td>
        <button class="btn btn-danger" onclick="deleteStudent(${s.id})">
          Delete
        </button>
      </td>
    `;
        tbody.appendChild(tr);
    });

    document.getElementById("total-students").innerText = students.length;
}

function renderRooms() {
    const tbody = document.querySelector("#rooms-table tbody");
    tbody.innerHTML = "";

    rooms.forEach(r => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${r.no}</td>
      <td>${r.type}</td>
      <td>${r.capacity}</td>
      <td>${r.occupied}</td>
      <td>${r.status}</td>
      <td>
        <button class="btn btn-danger" onclick="deleteRoom('${r.no}')">
          Delete
        </button>
      </td>
    `;
        tbody.appendChild(tr);
    });

    document.getElementById("occupied-rooms").innerText =
        rooms.filter(r => r.occupied > 0).length;
}

function renderPayments() {
    const tbody = document.querySelector("#payments-table tbody");
    tbody.innerHTML = "";

    payments.forEach(p => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${p.receipt}</td>
      <td>${p.student}</td>
      <td>${p.amount}</td>
      <td>${p.date}</td>
      <td>${p.method}</td>
      <td>${p.status}</td>
      <td>
        <button class="btn btn-danger" onclick="deletePayment(${p.receipt})">
          Delete
        </button>
      </td>
    `;
        tbody.appendChild(tr);
    });

    document.getElementById("pending-payments").innerText =
        payments.filter(p => p.status !== "Paid").length;
}

function renderComplaints() {
    const tbody = document.querySelector("#complaints-table tbody");
    tbody.innerHTML = "";

    complaints.forEach(c => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${c.id}</td>
      <td>${c.student}</td>
      <td>${c.issue}</td>
      <td>${c.date}</td>
      <td>${c.status}</td>
      <td>
        <button class="btn btn-danger" onclick="deleteComplaint(${c.id})">
          Delete
        </button>
      </td>
    `;
        tbody.appendChild(tr);
    });

    document.getElementById("active-complaints").innerText =
        complaints.filter(c => c.status !== "Resolved").length;
}

function renderStaff() {
    const tbody = document.querySelector("#staff-table tbody");
    tbody.innerHTML = "";

    staff.forEach(s => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.position}</td>
      <td>${s.phone}</td>
      <td>${s.shift}</td>
      <td>${s.salary}</td>
      <td>
        <button class="btn btn-danger" onclick="deleteStaff(${s.id})">
          Delete
        </button>
      </td>
    `;
        tbody.appendChild(tr);
    });
}

/* DELETE FUNCTIONS (GLOBAL) */
window.deleteStudent = function (id) {
    students = students.filter(s => s.id !== id);
    renderStudents();
};

window.deleteRoom = function (no) {
    rooms = rooms.filter(r => r.no !== no);
    renderRooms();
};

window.deletePayment = function (receipt) {
    payments = payments.filter(p => p.receipt !== receipt);
    renderPayments();
};

window.deleteComplaint = function (id) {
    complaints = complaints.filter(c => c.id !== id);
    renderComplaints();
};

window.deleteStaff = function (id) {
    staff = staff.filter(s => s.id !== id);
    renderStaff();
};

/*INITIAL LOAD */
document.addEventListener("DOMContentLoaded", () => {
    renderStudents();
    renderRooms();
    renderPayments();
    renderComplaints();
    renderStaff();
});

document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("aside nav ul li a");
    const tabs = document.querySelectorAll(".tab-content");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            // remove active class from all tabs
            tabs.forEach(tab => tab.classList.remove("active"));

            // remove active class from nav items
            document.querySelectorAll("aside nav ul li")
                .forEach(li => li.classList.remove("active"));

            // get target tab id
            const targetId = link.getAttribute("href").substring(1);
            const targetTab = document.getElementById(targetId);

            if (targetTab) {
                targetTab.classList.add("active");
            }

            // add active class to clicked nav
            link.parentElement.classList.add("active");
        });
    });
});

