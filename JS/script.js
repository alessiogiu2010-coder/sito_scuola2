// dichiaro le variabili

const sezione_dove=document.getElementById("dove");
const sezione_chisiamo=document.getElementById("chisiamo");
const sezione_corsi1=document.getElementById("corsi_1");

const btn_corsi=document.getElementById("btn_corsi")
const btn_chisiamo = document.getElementById("btn_chisiamo");

function mostra_sezione_chisiamo() {
    sezione_dove.style.display = "none";
    sezione_chisiamo.style.display = "flex";
}
function sezione_Corsi(){
    sezione_dove.style.display = "none";
    sezione_chisiamo.style.display = "none";
    sezione_corsi1.style.display ="flex";
}

//applico le azioni ai pulsanti
btn_chisiamo.addEventListener("click", mostra_sezione_chisiamo);
btn_corsi.addEventListener("click",sezione_Corsi );