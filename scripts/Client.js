
const adminsPaswword = 'TRIPCAMP';

function validate(email, password) {
    let emailRGEX = new RegExp('[a-z0-9]+@[a-z]+\.[a-z]{2,3}');
    var emailResult = emailRGEX.test(email);
    let passwordRGEX = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");
    var passwordResult = passwordRGEX.test(password);
    if (!emailResult)
        alert("Please enter a valid email address.");
    else
        if (!passwordResult)
            alert("Password must be  'strong': 8 charachters long, use a combination of letters, numbers, cases, and symbols")
    return (passwordResult && emailResult);
}


function log_in(event) {
    event.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    if (!validate(email, password))
        return;
    userData = new User(null, password, email);
   const message="you are not an existing user please register";
   const url="https://tripcamp/api/users/login";
   postFxmlhttpRequest(url, userData, callbackLogInSignUp, null, message);
}


function sign_up(event) {
    event.preventDefault();
    let new_name = document.getElementById("new_User").value;
    let new_password = document.getElementById("new_password").value;
    let new_email = document.getElementById("new_email").value;
    if (!validate(new_email, new_password))
        return;
    let userData = new User(new_name, new_password, new_email);
    const message = "you are an existing user please log in";
    const url = "https://tripcamp/api/users/signup";
    postFxmlhttpRequest(url, userData, callbackLogInSignUp, null, message);

}

function callbackLogInSignUp() {
    window.location.hash = "#home";
}


function checkAdminPassword(event) {
    event.preventDefault();
    let passwordSearch = document.getElementById("adminPassword").value;
    if (passwordSearch == adminsPaswword) {
        window.location.hash = "#registration";
    }
    else
        alert("Please enter the correct admin's password");

}

function refreshAllButtons() {
    let allbuttons = document.getElementsByClassName("btndiv");
    for (let index = 0; index < allbuttons.length; index++)
        allbuttons[index].innerHTML = "";
}





//get all campers
function getAllCampers() {
    refreshAllButtons();
    let getallcampersDiv = document.getElementById("getAllCampers");
    const url = "https://tripcamp/api/campers/";
    const message = "no campers"
    getallcampersDiv.innerHTML = document.getElementById('loaderIconTemplate').innerHTML;
    getFxmlhttpRequest(url, getallcampersDiv, callbackGet, message)
}

//get camper by name
function getACamperByName() {
    refreshAllButtons();
    let getACamperByNameDiv = document.getElementById("getACamperByName");
    getACamperByNameDiv.innerHTML = document.getElementById("templeteNameData").innerHTML;
    getACamperByNameDiv.addEventListener("submit", (e) => {
        e.preventDefault();
        let nameSearch = document.getElementById("nameToSearch").value;
        let url = "https://tripcamp/api/campers/search?name=";
        let message = "can not find campers with the last name: " + nameSearch;
        getACamperByNameDiv.innerHTML = document.getElementById('loaderIconTemplate').innerHTML;
        getFxmlhttpRequest(url + nameSearch, getACamperByNameDiv, callbackGet, message)
    });
}

function callbackGet(data, div) {
    div.innerHTML = null;
    data.map(element => {
        div.innerHTML += "name: " + element.firstName + " last name: " + element.lastName + " grade: " + element.grade + " phone number: " + element.phoneNumber + " ID: " + element.id;
        div.innerText += "\n";
    });
}

//get camper by id
function getACamperById() {
    refreshAllButtons();
    let getAcmperdiv = document.getElementById("getACamper");
    getAcmperdiv.innerHTML = document.getElementById("templeteIdData").innerHTML;
    getAcmperdiv.addEventListener("submit", (e) => {
        e.preventDefault();
        let idSearch = document.getElementById("idToSearch").value;
        let url = "https://tripcamp/api/campers/";
        let message = "can not find camper with id: " + idSearch;
        getAcmperdiv.innerHTML = document.getElementById('loaderIconTemplate').innerHTML;
        getFxmlhttpRequest(url + idSearch, getAcmperdiv, callbackGetById, message);
    });
}

function callbackGetById(data, div) {
    div.innerHTML = "name: " + data.firstName + " last name: " + data.lastName + " grade: " + data.grade + " phone number: " + data.phoneNumber + " ID: " + data.id;
}


function getFxmlhttpRequest(url, div, callback, message) {
    const xhttp = new FXMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (xhttp.readyState == 4) {
            if (xhttp.status !== 200) {
                alert(message);
                refreshAllButtons();
            }
            else if (xhttp.status == 200) {
                const data = JSON.parse(xhttp.responseText);
                callback(data, div);
            }
        }
    }
    xhttp.open("GET", url, false);
    xhttp.send();
}



//add a camper 


function addNewCamper() {
    refreshAllButtons();
    let addNewCamperDiv = document.getElementById("addNewCamper");
    addNewCamperDiv.innerHTML = document.getElementById("templeteAllData").innerHTML;
    addNewCamperDiv.addEventListener("submit", (e) => {
        e.preventDefault();
        const xhttp = new FXMLHttpRequest();
        let fNameT = document.getElementById("fName").value;
        let lNameT = document.getElementById("lName").value;
        let gTemp = document.getElementById("grade").value;
        let pTemp = document.getElementById("pNumber").value;
        let idTemp = document.getElementById("idNew").value;
        let camperData = new camper(fNameT, lNameT, gTemp, pTemp, idTemp);
        addNewCamperDiv.innerHTML = document.getElementById('loaderIconTemplate').innerHTML;
        const url = "https://tripcamp/api/campers/";
        const message = "can not have two campers with the same ID";
        postFxmlhttpRequest(url, camperData, callbackAdd, addNewCamperDiv, message);
    });
}

function callbackAdd(camperData, div) {
    div.innerHTML = 'You added ' + camperData.firstName + ' ' + camperData.lastName + ' succesfully';
}


//POST
function postFxmlhttpRequest(url, dataObj, callback, div, message) {
    const xhttp = new FXMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (xhttp.readyState == 4) {
            if (xhttp.status !== 200) {
                alert(message);
                refreshAllButtons();
            }

            else if (xhttp.status == 200)
                callback(dataObj, div);
        }
    }
    xhttp.open("POST", url, false);
    xhttp.send(dataObj);
}


//remove a camper
function removeACamper() {
    refreshAllButtons();
    let removeCamperDiv = document.getElementById("removeACamper");
    removeCamperDiv.innerHTML = document.getElementById("templeteIdData").innerHTML;
    removeCamperDiv.addEventListener("submit", (e) => {
        e.preventDefault();
        let idDelete = document.getElementById("idToSearch").value;
        const xhttp = new FXMLHttpRequest();
        removeCamperDiv.innerHTML = document.getElementById('loaderIconTemplate').innerHTML;
        xhttp.onreadystatechange = function () {
            if (xhttp.readyState == 4) {
                if (xhttp.status !== 200) {
                    refreshAllButtons();
                    alert("can not remove not exsisting camper");
                }
                else if (xhttp.status == 200) {
                    removeCamperDiv.innerHTML = 'You removed camper succesfully';
                }
            }
        }
        let url = "https://tripcamp/api/campers/";
        xhttp.open("DELETE", url + idDelete, false);
        xhttp.send();
    });
}


//update a camper
function updateCamperData() {
    refreshAllButtons();
    let updateCamperDataDiv = document.getElementById("updateCamperData");
    updateCamperDataDiv.innerHTML = document.getElementById("templeteAllData").innerHTML;
    updateCamperDataDiv.addEventListener("submit", (e) => {
        e.preventDefault();
        const xhttp = new FXMLHttpRequest();
        let fNameT = document.getElementById("fName").value;
        let lNameT = document.getElementById("lName").value;
        let gTemp = document.getElementById("grade").value;
        let pTemp = document.getElementById("pNumber").value;
        let idChange = document.getElementById('idNew').value;
        let camperData = new camper(fNameT, lNameT, gTemp, pTemp, idChange);
        updateCamperDataDiv.innerHTML = document.getElementById('loaderIconTemplate').innerHTML;
        xhttp.onreadystatechange = function () {
            if (xhttp.readyState == 4) {
                if (xhttp.status !== 200) {
                    refreshAllButtons();
                    alert("can not update camper that doesn't exist");
                }
                else if (xhttp.status == 200) {
                    updateCamperDataDiv.innerHTML = 'You updated ' + fNameT + ' ' + lNameT + 'informaition succesfully';
                }
            }
        }
        let url = "https://tripcamp/api/campers/";
        xhttp.open("PUT", url + idChange, false);
        xhttp.send(camperData);
    });
}