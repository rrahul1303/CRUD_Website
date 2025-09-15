let form = document.querySelector(".form");
let container = document.querySelector(".container");

let form_start = document.querySelector("#form_start");
let circular=document.querySelector(".circular");
let circular_div=document.querySelector(".circular_div");

let search = document.querySelector('#search');

let tbody = document.getElementsByTagName('tbody')[0];
let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let addressInput = document.querySelector("#address");
let mobileInput = document.querySelector("#mobile");
let emailAlert=document.querySelector(".emailAlert");
let mobileAlert=document.querySelector(".mobileAlert");

function addpeople() {
    
    
    form.style.display = "block";
    container.style.opacity = "0.3";
    container.style.pointerEvents = "none";
    form_start.style.display="block";
    circular_div.style.display="none";
}

function closebtn() {
    form.style.display = "none";
    container.style.opacity = "1";
    container.style.pointerEvents = "auto";
}







form_start.addEventListener('submit', function (event) {
    event.preventDefault();
   
    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let address = addressInput.value.trim();
    let mobile = mobileInput.value.trim();

    let emailExists = false;
    let mobileExists = false;

    const datarows = document.querySelectorAll("tbody tr");

    datarows.forEach((row) => {
        const existingEmail = row.cells[2].textContent.trim();
        const existingMobile = row.cells[4].textContent.trim();

        if (existingEmail === email) {
            emailExists = true;
        }
        if (existingMobile === mobile) {
            mobileExists = true;
        }
    });

    if (emailExists) {
        emailAlert.style.display = "inline-block";
        mobileAlert.style.display = "none";
       
        return;
    }

    if (mobileExists) {
        mobileAlert.style.display = "inline-block";
        emailAlert.style.display = "none";
        
        return;
    }

    // Only insert new row if no duplicates found
    let newRow = tbody.insertRow();

    const serialCell = newRow.insertCell(0);
    serialCell.textContent = tbody.rows.length;

    let nameCell = newRow.insertCell(1);
    nameCell.textContent = name;

    let emailCell = newRow.insertCell(2);
    emailCell.textContent = email;

    let addressCell = newRow.insertCell(3);
    addressCell.textContent = address;

    let mobileCell = newRow.insertCell(4);
    mobileCell.textContent = mobile;

    const UpdatebuttonCell = newRow.insertCell(5);
    const DeletebuttonCell = newRow.insertCell(6);

    const updatebtn = document.createElement('button');
    updatebtn.textContent = 'Update';

    const deletebtn = document.createElement('button');
    deletebtn.textContent = 'Delete';

    updatebtn.classList.add("updatebtn");
    deletebtn.classList.add('deletebtn');

    UpdatebuttonCell.appendChild(updatebtn);
    DeletebuttonCell.appendChild(deletebtn);

    emailAlert.style.display = "none";
    mobileAlert.style.display = "none";

    saveData();
    form_start.reset();
    attachDeleteEvents();
    attachUpdateEvents();
    updateSerialNumbers();
    progress();
});


function saveData() {
    localStorage.setItem("data", tbody.innerHTML);
}

function showTask() {
    tbody.innerHTML = localStorage.getItem("data") || "";
    updateSerialNumbers();
    attachDeleteEvents();
    attachUpdateEvents();
}

function attachDeleteEvents() {
    const deleteButtons = document.querySelectorAll('.deletebtn');
    deleteButtons.forEach((button) => {
        button.addEventListener('click', function () {
            this.closest("tr").remove();
            updateSerialNumbers();
            saveData();
        });
    });
}

function attachUpdateEvents() {
    const updateButtons = document.querySelectorAll('.updatebtn');
    updateButtons.forEach((button) => {
        button.addEventListener('click', function () {
            const row = this.closest("tr");
            nameInput.value = row.cells[1].textContent;
            emailInput.value = row.cells[2].textContent;
            addressInput.value = row.cells[3].textContent;
            mobileInput.value = row.cells[4].textContent;

            form.style.display = "block";
            container.style.opacity = "0.3";
            container.style.pointerEvents = "none";

            row.remove();
            updateSerialNumbers();
            saveData();
        });
    });
}

function updateSerialNumbers() {
    const rows = document.querySelectorAll("tbody tr");
   
    rows.forEach((row, index) => {
        row.cells[0].textContent = index + 1;
    });
}

function searching(){
    let content=search.value.toLowerCase();
    
    const rows = document.querySelectorAll("tbody tr");  // all rows

    rows.forEach(row => {
        const cells = row.querySelectorAll("td");
        let matchFound = false;

        cells.forEach(cell => {
            if (cell.textContent.toLowerCase().includes(content)) {
                matchFound = true;
            }
        });

        if (matchFound) {
            row.style.display = "";   // show matching row
        } else {
            row.style.display = "none";  // hide non-matching row
        }
    });
}

showTask();


    function progress(){
        let progressStartValue = 0,
        progressEndValue=120,
        speed=20;
    let  progress_start =  setInterval(() => {
    
    progressStartValue++;
  
   form_start.style.display="none";
   circular_div.style.display="flex";
    
   
    circular.style.background=`conic-gradient(#16b31c ${progressStartValue * 3}deg, #ededed 0deg)`

    if(progressStartValue == progressEndValue){
    clearInterval(progress_start);
    }
   
},speed);
}

window.onload = function() {
    alert("For the best experience, please use desktop mode!");
  };