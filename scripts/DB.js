
function dataBaseLogin(userData) {
    let Users = JSON.parse(localStorage.getItem("allUsers"));
    if (!Users)
        throw "no users";
    let user = Users.find(element => (element.email === userData.email) && (element.password === userData.password));
    if (!user)
        throw "no such user";
    return true;
}


function dataBaseRegistration(userData){
    let Users = JSON.parse(localStorage.getItem("allUsers"));
    if (!Users)
        Users = new Array();
    if (Users.find(element => (element.email === userData.email)))
        throw "you already have an account";
    Users.push(userData);
    localStorage.setItem("allUsers", JSON.stringify(Users));
    return true;
}

function getEveryCamper() {
    let data = JSON.parse(localStorage.getItem("allCampers"));
    if (!data.length)
        throw "no campers";
    return JSON.stringify(data);
}

function getSingleCamperByID(wantedId) {
    let data = JSON.parse(localStorage.getItem("allCampers"));
    if (!data.length)
        throw "no camper"
    let camper = data.find(element => (element.id == wantedId));
    if (!camper)
        throw "no camper";
    return JSON.stringify(camper);
}

function getSingleCamperByName(wantedName) {
    let data = JSON.parse(localStorage.getItem("allCampers"));
    if (!data.length)
        throw "no camper"
    let campersFound = [];
    data.forEach(element => {
        if (element.lastName === wantedName){
            campersFound.push(element);}
         });
    if (!campersFound.length)
        throw "no camper";
    return JSON.stringify(campersFound);
}

function addACamper(camperData) {
    let data = JSON.parse(localStorage.getItem("allCampers"))
    if (data === null) {
        let data=[];
        data.push(camperData);
        localStorage.setItem("allCampers", JSON.stringify(data));
    }
    else {
        let check = data.find(element => (element.id === camperData.id));
        if (check)
            throw "has such camper";
        data.push(camperData);
        localStorage.setItem("allCampers", JSON.stringify(data));
    }
    return true;
}

function DeleteCamper(idReqrest) {
    let data = JSON.parse(localStorage.getItem("allCampers"));
    if (!data.length)
        throw "no camper";
    let camper = data.find(element => (element.id == idReqrest));
    if (!camper)
        throw "no camper";
    let wntedIndex = data.indexOf(camper);
    data.splice(wntedIndex,1);
    localStorage.setItem("allCampers", JSON.stringify(data));
    return true;
}

function updateNewData(idReqrest, camperData) {
    let data = JSON.parse(localStorage.getItem("allCampers"));
    if (!data.length)
        throw "no camper";
    let camper = data.find(element => (element.id == idReqrest));
    if (!camper)
        throw "no camper";
    let wntedIndex = data.indexOf(camper);
    data[wntedIndex] = camperData;
    localStorage.setItem("allCampers", JSON.stringify(data));
    return true;
}


