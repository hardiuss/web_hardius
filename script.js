// ==============================
// DATA
// ==============================

let destinations = JSON.parse(localStorage.getItem("destinations")) || [];
let schedules = JSON.parse(localStorage.getItem("schedules")) || [];
let budgets = JSON.parse(localStorage.getItem("budgets")) || [];
let checklist = JSON.parse(localStorage.getItem("checklist")) || [];


// ==============================
// DESTINATION
// ==============================

function addDestination(){

    const name=document.getElementById("destinationName").value;
    const date=document.getElementById("destinationDate").value;
    const day=document.getElementById("destinationDay").value;

    if(name=="" || date=="" || day==""){
        alert("Lengkapi data!");
        return;
    }

    destinations.push({
        name,
        date,
        day
    });

    saveData();

    document.getElementById("destinationName").value="";
    document.getElementById("destinationDate").value="";
    document.getElementById("destinationDay").value="";

    renderDestination();

}

function renderDestination(){

    let html="";

    destinations.forEach((item,index)=>{

        html += `
<div>

    <div>

        <h3>${item.name}</h3>

        <p>📅 ${item.date}</p>

        <p>🗓️ ${item.day} Hari</p>

    </div>

    <button
    class="delete-btn"
    onclick="deleteDestination(${index})">

    Hapus

    </button>

</div>
`;

    });

    document.getElementById("destinationList").innerHTML=html;

    updateDashboard();

}

function deleteDestination(index){

    destinations.splice(index,1);

    saveData();

    renderDestination();

}


// ==============================
// SCHEDULE
// ==============================

function addSchedule(){

    const time=document.getElementById("scheduleTime").value;
    const activity=document.getElementById("scheduleActivity").value;

    if(time=="" || activity==""){
        alert("Isi jadwal!");
        return;
    }

    schedules.push({
        time,
        activity
    });

    saveData();

    document.getElementById("scheduleTime").value="";
    document.getElementById("scheduleActivity").value="";

    renderSchedule();

}

function renderSchedule(){

    let html="";

    schedules.forEach((item,index)=>{

        html += `
<div>

    <div>

        <h3>🕒 ${item.time}</h3>

        <p>📌 ${item.activity}</p>

    </div>

    <button
    class="delete-btn"
    onclick="deleteSchedule(${index})">

    Hapus

    </button>

</div>
`;
    });

    document.getElementById("scheduleList").innerHTML=html;

    updateDashboard();

}

function deleteSchedule(index){

    schedules.splice(index,1);

    saveData();

    renderSchedule();

}



// ==============================
// BUDGET
// ==============================

function addBudget(){

    const name=document.getElementById("budgetName").value;
    const price=document.getElementById("budgetPrice").value;

    if(name=="" || price==""){
        alert("Lengkapi data!");
        return;
    }

    budgets.push({

        name,
        price:Number(price)

    });

    saveData();

    document.getElementById("budgetName").value="";
    document.getElementById("budgetPrice").value="";

    renderBudget();

}

function renderBudget(){

    let html="";

    let total=0;

    budgets.forEach((item,index)=>{

        total+=item.price;

        html += `
<div>

    <div>

        <h3>${item.name}</h3>

        <p>💰 Rp ${item.price.toLocaleString('id-ID')}</p>

    </div>

    <button
        class="delete-btn"
        onclick="deleteBudget(${index})">

        Hapus

    </button>

</div>
`;

    });

    document.getElementById("budgetList").innerHTML=html;

    document.getElementById("budgetTotal").innerHTML=
    "Rp "+total.toLocaleString();

    updateDashboard();

}

function deleteBudget(index){

    budgets.splice(index,1);

    saveData();

    renderBudget();

}



// ==============================
// CHECKLIST
// ==============================

function addItem(){

    const item=document.getElementById("itemName").value;

    if(item==""){
        alert("Masukkan barang!");
        return;
    }

    checklist.push({

        item,
        done:false

    });

    saveData();

    document.getElementById("itemName").value="";

    renderChecklist();

}

function renderChecklist(){

    let html="";

    checklist.forEach((data,index)=>{

        html+=`

        <div>

        <label>

        <input
        type="checkbox"

        ${data.done ? "checked" : ""}

        onchange="toggleItem(${index})">

        ${data.item}

        </label>

        <button
        class="delete-btn"
        onclick="deleteItem(${index})">

        Hapus

        </button>

        </div>

        `;

    });

    document.getElementById("checklistList").innerHTML=html;

    updateDashboard();

}

function toggleItem(index){

    checklist[index].done=!checklist[index].done;

    saveData();

}

function deleteItem(index){

    checklist.splice(index,1);

    saveData();

    renderChecklist();

}



// ==============================
// NOTES
// ==============================

const note=document.getElementById("note");

note.value=localStorage.getItem("note") || "";

function saveNote(){

    localStorage.setItem(

        "note",
        note.value

    );

    alert("Catatan berhasil disimpan.");

}



// ==============================
// DASHBOARD
// ==============================

function updateDashboard(){

    document.getElementById("totalDestination").innerHTML=
    destinations.length;

    document.getElementById("totalSchedule").innerHTML=
    schedules.length;

    document.getElementById("totalChecklist").innerHTML=
    checklist.length;

    let total=0;

    budgets.forEach(item=>{

        total+=item.price;

    });

    document.getElementById("totalBudget").innerHTML=
    "Rp "+total.toLocaleString();

}



// ==============================
// SAVE
// ==============================

function saveData(){

    localStorage.setItem(

        "destinations",

        JSON.stringify(destinations)

    );

    localStorage.setItem(

        "schedules",

        JSON.stringify(schedules)

    );

    localStorage.setItem(

        "budgets",

        JSON.stringify(budgets)

    );

    localStorage.setItem(

        "checklist",

        JSON.stringify(checklist)

    );

}



// ==============================
// DARK MODE
// ==============================

const darkBtn=document.getElementById("darkMode");

darkBtn.onclick=function(){

    document.body.classList.toggle("dark");

}



// ==============================
// LOAD
// ==============================

renderDestination();

renderSchedule();

renderBudget();

renderChecklist();

updateDashboard();