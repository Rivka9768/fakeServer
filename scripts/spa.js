const currentPage = document.getElementById("mainContent");

function loadPage() {
    const url = window.location.hash.slice(1);
    switch (url) {
        case "logIn":
            currentPage.innerHTML = document.getElementById("loginTemplate").innerHTML;
            break;
        case "registration":
            currentPage.innerHTML = document.getElementById("signupTemplate").innerHTML;
            break;
        case "home": {
            currentPage.innerHTML = document.getElementById("homeTemplate").innerHTML;
            break;
        }
        case "adminRegistration": {
            currentPage.innerHTML = document.getElementById("adminSignUpTemplate").innerHTML;
            break;
        }
        default:
            window.location.hash = "#logIn";
        break;

    }
}

loadPage();
window.addEventListener("hashchange", loadPage);


function deleteHistory() {
    window.location.replace("./index.html#logIn");
}






