const API_URL = "https://flynn.boolean.careers/exercises/api/random/mail";
const emailList = document.getElementById("email-list");

// funzione per aggiungere l'email alla lista
function aggiungiEmail(email) {
    const list = document.createElement("li");
    list.textContent = email;
    emailList.appendChild(list);
}

// elimino la scritta caricamento
emailList.innerHTML = "";

for (let i = 0; i < 10; i++) {
    fetch(API_URL)
        .then(response => {
            return response.json()
        })
        .then(json => {
            aggiungiEmail(json.response);
        })
        .catch(error => {
            console.error("Errore:", error);
        });
}