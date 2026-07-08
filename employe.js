const employeearray = JSON.parse(localStorage.getItem("data")) || [];

const addemployee = document.getElementById("addemployee")
const closeDrawer = document.getElementById("closeDrawer")
const draweroverlay = document.querySelector(".drawer-overlay")
const drawerslide = document.querySelector(".drawer-slide")
const off = document.querySelector(".offbtn")
const on = document.querySelector(".onbtn")
const empname = document.getElementById("empname")
const empjob = document.getElementById("empjob")
const level = document.getElementById("level")
const save = document.getElementById("save-employee")
let cards = document.querySelector(".card-container")
let isavailable = false
let editingEmployee = null;

addemployee.addEventListener("click", function () {
    draweroverlay.classList.add('open')
    drawerslide.classList.add('open')
})

closeDrawer.addEventListener("click", function () {
    draweroverlay.classList.remove('open')
    drawerslide.classList.remove('open')
})

draweroverlay.addEventListener("click", () => {
    draweroverlay.classList.remove('open')
    drawerslide.classList.remove('open')
})

function saveData(){
    localStorage.setItem("data", JSON.stringify(employeearray))
}

off.addEventListener("click", () => {
    isavailable = false
})

on.addEventListener("click", () => {
    isavailable = true
})

save.addEventListener("click", () => {

    if (editingEmployee === null) {

        const employee = {
            name: empname.value,
            job: empjob.value,
            place: level.value,
            available: isavailable
        };

        employeearray.push(employee);

    } else {

        editingEmployee.name = empname.value;
        editingEmployee.job = empjob.value;
        editingEmployee.place = level.value;
        editingEmployee.available = isavailable;

        editingEmployee = null;
    }

    isavailable = false;

    empname.value = "";
    empjob.value = "";
    level.value = "";

    draweroverlay.classList.remove("open");
    drawerslide.classList.remove("open");

    renderEmployees();
    saveData()
});

function renderEmployees() {

    cards.innerHTML = "";

    employeearray.forEach(employee => {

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

        const btnContainer = document.createElement("div");
        btnContainer.classList.add("btncontainer");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit")

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete")

        btnContainer.append(editBtn, deleteBtn);

        card.append(
            names,
            jobs,
            title,
            available,
            btnContainer
        );

        cards.append(card);

        editBtn.addEventListener("click", () => {

            draweroverlay.classList.add("open");
            drawerslide.classList.add("open");

            empname.value = employee.name;
            empjob.value = employee.job;
            level.value = employee.place;
            isavailable = employee.available;

            editingEmployee = employee;

        });

        deleteBtn.addEventListener("click", () => {

            const index = employeearray.indexOf(employee);

            employeearray.splice(index, 1);

            renderEmployees();
            saveData()

        });

    });

}

renderEmployees();

        // save.addEventListener("click", () => {
        //     const employee = {
        //         name: empname.value,
        //         job: empjob.value,
        //         place: level.value,
        //         available: isavailable
        //     }

        //     if (editingEmployee === null) {
        //         employeearray.push(employee)
        //         isavailable = false;
        //         draweroverlay.classList.remove("open")
        //         drawerslide.classList.remove("open")
        //         empjob.value = ""
        //         empname.value = ""
        //         level.value = ""
        //         createEmployeeCard()
        //     }
        //     else {
        //         editingEmployee.name = empname.value
        //         editingEmployee.job = empjob.value
        //         editingEmployee.place = level.value
        //     }

        // })

        // function createEmployeeCard() {
        //     let card = document.createElement("div")
        //     let names = document.createElement("p")
        //     let jobs = document.createElement("p")
        //     let titel = document.createElement("p")
        //     let precence = document.createElement("input")
        //     const btncontainer = document.createElement("div")
        //     const editbtn = document.createElement("button")
        //     const deletebtn = document.createElement("button")
        //     editbtn.textContent = "Edit"
        //     deletebtn.textContent = "Delete"
        //     btncontainer.append(editbtn, deletebtn)
        //     btncontainer.classList.add("btncontainer")
        //     editbtn.classList.add("edit")
        //     deletebtn.classList.add("delete")
        //     precence.type = "checkbox"
        //     precence.disabled = true;

        //     const employee = employeearray[employeearray.length - 1];

        //     names.textContent = `👤 ${employee.name}`;
        //     jobs.textContent = `💼 ${employee.job}`;
        //     titel.textContent = `⭐ ${employee.place}`;
        //     precence.checked = employee.available;
        //     card.classList.add("card")
        //     names.classList.add("name")
        //     jobs.classList.add("job")
        //     titel.classList.add("title")

        //     card.append(names, jobs, titel, precence, btncontainer)
        //     cards.append(card)

        //     editbtn.addEventListener("click", () => {
        //         draweroverlay.classList.add('open')
        //         drawerslide.classList.add('open')

        //         empname.value = employee.name
        //         empjob.value = employee.job
        //         level.value = employee.place

        //         editingEmployee = employee
        //     })
        // }
