let dashboard = JSON.parse(localStorage.getItem("data")) || []

const leaderbox = document.querySelector(".leaderbox")

document.getElementById("numemployee").textContent = dashboard.length
const activeEmployee = document.getElementById("activeemployee");

const active = dashboard.filter(emp => emp.available);

activeEmployee.textContent = active.length;

const inactiveEmployee = document.getElementById("inactiveemployee");

const inactive = dashboard.filter(emp => !emp.available);

inactiveEmployee.textContent = inactive.length;

let title = dashboard.filter(emp => {
    return emp.place === "teamleader"
})

title.forEach(employee => {

    const card = document.createElement("div");
    card.classList.add("card");

    const names = document.createElement("p");
    names.textContent = `👤 ${employee.name}`;

    const jobs = document.createElement("p");
    jobs.textContent = `💼 ${employee.job}`;

    const title = document.createElement("p");
    title.textContent = `⭐ ${employee.place}`;

    const available = document.createElement("input");
    available.type = "checkbox";
    available.checked = employee.available;
    available.disabled = true;
    card.append(names, jobs, title, available)
    leaderbox.append(card)
})

