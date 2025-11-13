// ajouter un joueur
let ajouter_un_joueur = document.getElementById("ajouter_un_joueur");


ajouter_un_joueur.addEventListener("click",function(){
    window.location.href = "ajouterJoueur.html";
});



// json
async function listjoueurs() {
  try {
    let response = await fetch('data.json');
    let data = await response.json();
    Joueurs = data.joueurs;
    // console.log(Joueurs);
  } catch (error) {
    console.error('Erreur', error);
  }
  afficherJoueurs()
}
listjoueurs();
let Joueurs = [];
// affichage des joueurs

function afficherJoueurs(){
    let countiner = document.getElementById("listJoueurs");
    // countiner.innerHTML = "";
    console.log(Joueurs);
    
    Joueurs.forEach(joueurs=>{
        const cartjoueur = document.createElement('div');
        cartjoueur.className = "cartPlayer"
        cartjoueur.innerHTML=`
        <div class="cartPlayer joueur_n1 w-40 grid p-6 items-center text-center ml-4 border-2 my-2 rounded-md">
        <div class="w-20 rounded-full ml-4">

            <img class="w-20 rounded-full" src="${joueurs.picProfil}" alt="" />
        </div>
          <label for="nom">${joueurs.nom}</label>
          <label class="text-red-600" for="poste">${joueurs.poste}</label>
          <label class="text-blue-600" for="poste">${joueurs.nationalité}</label>
          <label class="text-fuchsia-950" for="prix">${joueurs.prix}</label>
        </div>
        `;
        countiner.appendChild(cartjoueur);
    })
}

// ajouter dans local storage
let nom = document.getElementById('nom').value;
let poste = document.getElementById('poste').value;
let nationalites = document.getElementById('nationalites').value;
let prix = document.getElementById('prix').value;
let btn_ajouter = document.getElementById('btn_ajouter');
let formAjouterJoueur = document.getElementById('formAjouterJoueur');

const joueurform = {
  nom: nom,
  poste : poste,
  nationalites : nationalites,
  prix : prix

}
const objetJSON = JSON.stringify(joueurform);

btn_ajouter.addEventListener('click',function(){
})

localStorage.setItem('joueurform',objetJSON);
// Joueurs.push(objetJSON);
formAjouterJoueur.reset();
console.log('données enregestrie');
console.log(objetJSON);

