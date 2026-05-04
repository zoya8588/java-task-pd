// starting(loading existing members from local storage)
let members = JSON.parse(localStorage.getItem("members")) || []
// stores the index of members which are being edited 
let editIndex = null 
// stores the index of members which are going to be deleted 
let deleteIndex = null
// starting call to show the table on the screen

display()
// form submission 

document.getElementById("memberForm").addEventListener("submit",function(e){

    // this will prevent refresh on submitting
e.preventDefault() 

// this will clear old input or messages

clearErrors()

// this section will capture the values/data from the fields which are being input
let name = document.getElementById("name").value.trim()
let email = document.getElementById("email").value.trim()
let mobile = document.getElementById("mobile").value.trim()
let department = document.getElementById("department").value
let position = document.getElementById("position").value

// this will fetch radio button values or options
let status = document.querySelector('input[name="status"]:checked')

// this will capture checkbox values or options 
let skills = []
document.querySelectorAll(".skills input:checked").forEach(s=>{
skills.push(s.value)
})

// Logics validities 

let valid=true

if(!/^[A-Za-z ]+$/.test(name)){
document.getElementById("nameError").innerText="Enter valid name"
valid=false
}

if(!email.includes("@")){
document.getElementById("emailError").innerText="Enter valid email"
valid=false
}

if(!/^[0-9]{10}$/.test(mobile)){
document.getElementById("mobileError").innerText="Enter 10 digit mobile"
valid=false
}

if(department==""){
document.getElementById("departmentError").innerText="Select department"
valid=false
}

if(position==""){
document.getElementById("positionError").innerText="Select position"
valid=false
}

if(!status){
document.getElementById("statusError").innerText="Select status"
valid=false
}

if(skills.length === 0){
document.getElementById("skillsError").innerText="Select at least one skill"
valid=false
}

if(!valid) return


// creating member object

let member={
name,
email,
mobile,
department,
position,
skills:skills.join(", "),
status:status.value
}
// for saving and updating

if(editIndex===null){

// if edited updating the member 
members.push(member)

}else{
members[editIndex]=member
// reseting the edit state
editIndex=null  

}

// save updated array to local storage and refreshing the table

localStorage.setItem("members",JSON.stringify(members))

display()

// change button state back to add member from update member 

this.reset();
document.getElementById("submitBtn").innerText="Add member";

})

// this will render the table

function display(){

let rows=""

members.forEach((m,i)=>{

rows+=`
<tr>
<td>${m.name}</td>
<td>${m.email}</td>
<td>${m.mobile}</td>
<td>${m.department}</td>
<td>${m.position}</td>
<td>${m.skills}</td>
<td>${m.status}</td>
<td class="action">
<button class="edit" onclick="editMember(${i})">Edit</button>
<button class="delete" onclick="openModal(${i})">Delete</button>
</td>
</tr>
`
})

document.getElementById("tableBody").innerHTML=rows

}

// this will edit the functionality

function editMember(i){
    console.log("click")
    let m = members[i]

    document.getElementById("name").value = m.name
    document.getElementById("email").value = m.email
    document.getElementById("mobile").value = m.mobile
    document.getElementById("department").value = m.department
    document.getElementById("position").value = m.position

    // CHECK if value matched is save in the data of status 

    let statusRadios = document.querySelectorAll('input[name="status"]');
    statusRadios.forEach(radio => {
    // if saves it will enter the data on edit automatically there

        radio.checked = (radio.value === m.status);
    });

    let skillCheckboxes = document.querySelectorAll('.skills input[type="checkbox"]');
    skillCheckboxes.forEach(cb => cb.checked = false);

    let savedSkills = m.skills.split(", ");

    skillCheckboxes.forEach(cb => {
        if (savedSkills.includes(cb.value)) {
            cb.checked = true;
        }
    });

    editIndex = i
    document.getElementById("submitBtn").innerText = "Update Member";
}

//  this will search the functionality

function searchMember(){

let value=document.getElementById("search").value.toLowerCase()

let filtered = members.filter(m => m.name.toLowerCase().includes(value))

let rows=""

filtered.forEach((m,i)=>{

rows+=`
<tr>
<td>${m.name}</td>
<td>${m.email}</td>
<td>${m.mobile}</td>
<td>${m.department}</td>
<td>${m.position}</td>
<td>${m.skills}</td>
<td>${m.status}</td>
<td class="action">
<button class="edit" onclick="editMember(${i})">Edit</button>
<button class="delete" onclick="openModal(${i})">Delete</button>
</td>
</tr>
`
})

document.getElementById("tableBody").innerHTML=rows

}

function openModal(i){

// this will store what is marked for deletion
deleteIndex=i
document.getElementById("modal").style.display="flex"
}

function closeModal(){
document.getElementById("modal").style.display="none"
}

// remove the member from the database or form 

function confirmDelete(){

members.splice(deleteIndex,1)

// saves the data and refresh the page

localStorage.setItem("members",JSON.stringify(members))

display()

closeModal()

}

// the functions are utilize and form will get saved

function clearErrors(){
document.querySelectorAll(".error").forEach(e=>e.innerText="")
}