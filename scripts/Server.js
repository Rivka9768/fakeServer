
function server(url, method, dataUserCamper) {
    if (url.slice(21, 28) === "campers")
        return getFromDBCampers(url, method, dataUserCamper);
    if (url.slice(21, 26) === "users")
        return getFromDBUsers(url, method, dataUserCamper);
}

//==========================================
//  login/signup
//==========================================


function getFromDBUsers(url, method, userData) {
    if (url.slice(27) === "login")
        return getFromDataBaseLogIn(userData);
    return getFromDataBaseSignup(userData);
}

//login
function getFromDataBaseLogIn(userData) {
    try {
        dataBaseLogin(userData);
        return new serverResponse(null, 200);
    }
    catch (error) {
        return new serverResponse(null, 404);
    }
}

//signup
function getFromDataBaseSignup(userData) {
    try {
        dataBaseRegistration(userData);
        return new serverResponse(null, 200);
    }
    catch (error) {
        return new serverResponse(null, 404);
    }
}


//==========================================
//  Campers
//==========================================

function getFromDBCampers(url, method, camperData) {
    switch (method) {
        case "GET":
            return getFromDataBase(url);

        case "POST":
            return postInDataBase(camperData);

        case "DELETE":
            return deleteFromDataBase(url);

        case "PUT":
            return putInDataBase(camperData, url);
    }
}

//case GET
function getFromDataBase(url) {
    if (url[29] == null) {
        try {
            data = getEveryCamper();
            return new serverResponse(data, 200);
        }
        catch (error) {
            return new serverResponse(null, 404);
        }
    }
    else {
        if (url.slice(29, 41) === 'search?name=') {
            let nameRequest = url.slice(41);
            try {
                data = getSingleCamperByName(nameRequest);
                return new serverResponse(data, 200);
            }
            catch (error) {
                return new serverResponse(null, 404);
            }
        }
        else {
            let idRequest = url.slice(29);
            try {
                data = getSingleCamperByID(idRequest);
                return new serverResponse(data, 200);
            }
            catch (error) {
                return new serverResponse(null, 404);
            }
        }
    }
}

//case POST
function postInDataBase(camperData) {
    try {
        addACamper(camperData);
        return new serverResponse(null, 200);
    }
    catch (error) {
        return new serverResponse(null, 404);
    }
}

//case DELETE
function deleteFromDataBase(url) {
    let idReqrest = url.slice(29);
    try {
        DeleteCamper(idReqrest);
        return new serverResponse(null, 200);
    }
    catch (error) {
        return new serverResponse(null, 404);
    }
}

//case PUT
function putInDataBase(camperData, url) {
    let idReqrest = url.slice(29);
    try {
        updateNewData(idReqrest, camperData);
        return new serverResponse(null, 200);
    }
    catch (error) {
        return new serverResponse(null, 404);
    }
}
