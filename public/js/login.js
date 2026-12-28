document.addEventListener('DOMContentLoaded', function () {
  const formulaire = document.getElementById('formulaire-connexion');
  const champEmail = document.getElementById('email');
  const champMotDePasse = document.getElementById('motdepasse');
  const erreurEmail = document.getElementById('erreur-email');
  const erreurMotDePasse = document.getElementById('erreur-motdepasse');
  const messageSucces = document.getElementById('message-succes');
  const modeleEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  formulaire.addEventListener('submit', function (event) {
    event.preventDefault();
    erreurEmail.textContent = '';
    erreurMotDePasse.textContent = '';
    messageSucces.textContent = '';
    let valide = true;

    if (!modeleEmail.test(champEmail.value.trim())) {
      erreurEmail.textContent = 'Veuillez saisir une adresse email valide.';
      valide = false;
    }

    if (champMotDePasse.value.length < 6) {
      erreurMotDePasse.textContent = 'Le mot de passe doit contenir au moins 6 caractères.';
      valide = false;
    }

    if (valide) {
      messageSucces.textContent = 'Connexion réussie.';
    }
  });
});