// Menu mobile
document.querySelector('.mobile-menu').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Gestion des cookies CORRIGÉE
document.addEventListener('DOMContentLoaded', function() {
    // Vérifier si l'utilisateur a déjà fait un choix
    const cookiesChoice = getCookie('cookiesAccepted');
    
    if (cookiesChoice === '') {
        // Aucun choix n'a été fait, afficher la bannière
        document.getElementById('cookiesBanner').style.display = 'block';
    }
    
    document.getElementById('acceptCookies').addEventListener('click', function() {
        setCookie('cookiesAccepted', 'true', 365);
        document.getElementById('cookiesBanner').style.display = 'none';
    });
    
    document.getElementById('rejectCookies').addEventListener('click', function() {
        setCookie('cookiesAccepted', 'false', 365);
        document.getElementById('cookiesBanner').style.display = 'none';
    });
});

// Fonctions pour gérer les cookies
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return "";
}

// Système de vérification anti-robot
const verificationBtns = document.querySelectorAll('.verification-btn');
const verificationFeedback = document.getElementById('verificationFeedback');
const isHumanInput = document.getElementById('isHuman');
const submitBtn = document.getElementById('submitBtn');

verificationBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const isCorrect = this.getAttribute('data-value') === '10';
        
        // Réinitialiser tous les boutons
        verificationBtns.forEach(b => {
            b.classList.remove('correct', 'incorrect');
        });
        
        // Appliquer la classe appropriée
        if (isCorrect) {
            this.classList.add('correct');
            verificationFeedback.textContent = '✓ Vérification réussie! Vous pouvez maintenant envoyer votre message.';
            verificationFeedback.style.color = '#2ecc71';
            isHumanInput.value = 'true';
            submitBtn.disabled = false;
        } else {
            this.classList.add('incorrect');
            verificationFeedback.textContent = '✗ Réponse incorrecte. Veuillez réessayer.';
            verificationFeedback.style.color = '#e74c3c';
            isHumanInput.value = 'false';
            submitBtn.disabled = true;
        }
    });
});

// Gestion du formulaire de contact
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Vérification de la validation anti-robot
    if (isHumanInput.value !== 'true') {
        alert('Veuillez compléter la vérification de sécurité avant d\'envoyer votre message.');
        return;
    }
    
    // Récupération des données du formulaire
    const prenom = document.getElementById('prenom').value;
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const telephone = document.getElementById('telephone').value;
    const entreprise = document.getElementById('entreprise').value;
    const sujet = document.getElementById('sujet').value;
    const message = document.getElementById('message').value;
    
    // Récupération des services sélectionnés
    const selectedServices = [];
    document.querySelectorAll('input[name="services"]:checked').forEach(checkbox => {
        selectedServices.push(checkbox.value);
    });
    
    // Construction du message WhatsApp
    const whatsappMessage = `Nouveau message de ${prenom} ${nom} (${email})\n\nEntreprise: ${entreprise}\nTéléphone: ${telephone}\n\nSujet: ${sujet}\n\nMessage: ${message}\n\nServices intéressés: ${selectedServices.join(', ')}`;
    
    // Encodage pour URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Envoi par WhatsApp
    window.open(`https://wa.me/22957783280?text=${encodedMessage}`, '_blank');
    
    // Envoi par email
    const mailtoLink = `mailto:creativecode.serj@gmail.com?subject=Demande de contact: ${sujet}&body=${encodeURIComponent(`Nom: ${prenom} ${nom}\nEmail: ${email}\nTéléphone: ${telephone}\nEntreprise: ${entreprise}\n\nMessage: ${message}\n\nServices intéressés: ${selectedServices.join(', ')}`)}`;
    window.location.href = mailtoLink;
    
    // Afficher la modal de confirmation
    document.getElementById('confirmationModal').style.display = 'flex';
    
    // Réinitialisation du formulaire
    document.getElementById('contactForm').reset();
    isHumanInput.value = 'false';
    submitBtn.disabled = true;
    verificationFeedback.textContent = '';
    verificationBtns.forEach(btn => {
        btn.classList.remove('correct', 'incorrect');
    });
});

// Fermer la modal
document.getElementById('closeModal').addEventListener('click', function() {
    document.getElementById('confirmationModal').style.display = 'none';
});

// Gestion des inscriptions aux formations
const formationBtns = document.querySelectorAll('.formation-btn');
const formationModal = document.getElementById('formationModal');
const formationForm = document.getElementById('formationForm');
const formationModalTitle = document.getElementById('formationModalTitle');
const selectedFormationInput = document.getElementById('selectedFormation');

formationBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const formationName = this.getAttribute('data-formation');
        formationModalTitle.textContent = `Inscription à la formation: ${formationName}`;
        selectedFormationInput.value = formationName;
        formationModal.style.display = 'flex';
    });
});

// Fermer la modal de formation
document.getElementById('closeFormationModal').addEventListener('click', function() {
    formationModal.style.display = 'none';
});

// Gestion du formulaire d'inscription formation
formationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nom = document.getElementById('formationNom').value;
    const email = document.getElementById('formationEmail').value;
    const telephone = document.getElementById('formationPhone').value;
    const niveau = document.getElementById('formationNiveau').value;
    const formation = selectedFormationInput.value;
    
    // Construction du message WhatsApp pour la formation
    const whatsappMessage = `Nouvelle inscription formation: ${formation}\n\nNom: ${nom}\nEmail: ${email}\nTéléphone: ${telephone}\nNiveau: ${niveau}`;
    
    // Encodage pour URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Envoi par WhatsApp
    window.open(`https://wa.me/22957783280?text=${encodedMessage}`, '_blank');
    
    // Envoi par email
    const mailtoLink = `mailto:creativecode.serj@gmail.com?subject=Inscription formation: ${formation}&body=${encodeURIComponent(`Nom: ${nom}\nEmail: ${email}\nTéléphone: ${telephone}\nNiveau: ${niveau}\nFormation: ${formation}`)}`;
    window.location.href = mailtoLink;
    
    // Fermer la modal
    formationModal.style.display = 'none';
    
    // Afficher confirmation
    alert(`Merci ${nom} pour votre inscription à la formation ${formation}! Nous vous contacterons rapidement.`);
    
    // Réinitialiser le formulaire
    formationForm.reset();
});

// Animation au défilement
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Fermer les modals en cliquant à l'extérieur
window.addEventListener('click', function(e) {
    const confirmationModal = document.getElementById('confirmationModal');
    const formationModal = document.getElementById('formationModal');
    
    if (e.target === confirmationModal) {
        confirmationModal.style.display = 'none';
    }
    
    if (e.target === formationModal) {
        formationModal.style.display = 'none';
    }
});