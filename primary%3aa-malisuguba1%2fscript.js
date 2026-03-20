// =============================================
// FONCTIONS UTILITAIRES COMMUNES
// =============================================

/**
 * Affiche une notification à l'écran
 * @param {string} message - Le message à afficher
 * @param {string} type - Le type de notification (success, error, info, warning)
 */
function afficherNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification-toast');
    existingNotifications.forEach(notif => notif.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        font-weight: 600;
        box-shadow: 0 8px 30px rgba(0,0,0,0.15);
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;

    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 4000);
}

/**
 * Retourne la couleur selon le type de notification
 */
function getNotificationColor(type) {
    const colors = {
        success: 'linear-gradient(135deg, #27ae60 0%, #229954 100%)',
        error: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
        info: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
        warning: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)'
    };
    return colors[type] || colors.info;
}

/**
 * Formate un prix en format lisible
 * @param {number} prix - Le prix à formater
 * @returns {string} Prix formaté
 */
function formatPrix(prix) {
    return new Intl.NumberFormat('fr-FR').format(prix);
}

/**
 * Formate une date en français
 * @param {string} dateString - La date à formater
 * @returns {string} Date formatée
 */
function formatDate(dateString) {
    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
            return 'Date invalide';
        }
        return date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch (error) {
        console.error('Erreur formatage date:', error);
        return 'Date invalide';
    }
}

/**
 * Génère un code de commande unique
 * @returns {string} Code de commande
 */
function genererCodeCommande() {
    const lettres = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const chiffres = '23456789';
    let code = '';
    
    for (let i = 0; i < 3; i++) {
        code += lettres.charAt(Math.floor(Math.random() * lettres.length));
    }
    
    for (let i = 0; i < 3; i++) {
        code += chiffres.charAt(Math.floor(Math.random() * chiffres.length));
    }
    
    return code;
}

/**
 * Retourne le texte du statut
 * @param {string} statut - Le statut
 * @returns {string} Texte du statut
 */
function getStatutText(statut) {
    const statuts = {
        'en_attente': '⏳ En attente',
        'confirmee': '✅ Confirmée',
        'livree': '🚚 Livrée',
        'rejetee': '❌ Rejetée'
    };
    return statuts[statut] || statut;
}

/**
 * Valide un email
 * @param {string} email - L'email à valider
 * @returns {boolean} True si valide
 */
function validerEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Valide un numéro de téléphone (8 chiffres)
 * @param {string} telephone - Le numéro à valider
 * @returns {boolean} True si valide
 */
function validerTelephone(telephone) {
    const regex = /^[0-9]{8}$/;
    return regex.test(telephone);
}

/**
 * Valide un numéro NINA (12 caractères alphanumériques)
 * @param {string} nina - Le numéro NINA à valider
 * @returns {boolean} True si valide
 */
function validerNINA(nina) {
    const regex = /^[A-Z0-9]{12}$/;
    return regex.test(nina);
}

/**
 * Valide un mot de passe fort
 * @param {string} password - Le mot de passe à valider
 * @returns {boolean} True si valide
 */
function validerMotDePasse(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
}

/**
 * Sauvegarde les données dans le localStorage avec gestion d'erreur
 * @param {string} key - La clé
 * @param {any} data - Les données à sauvegarder
 */
function sauvegarderDonnees(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Erreur sauvegarde localStorage:', error);
        afficherNotification('Erreur de sauvegarde des données', 'error');
        return false;
    }
}

/**
 * Charge les données du localStorage avec gestion d'erreur
 * @param {string} key - La clé
 * @param {any} defaultValue - Valeur par défaut si erreur
 */
function chargerDonnees(key, defaultValue = []) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error('Erreur chargement localStorage:', error);
        afficherNotification('Erreur de chargement des données', 'error');
        return defaultValue;
    }
}

/**
 * Ouvre une modal générique
 * @param {string} titre - Le titre de la modal
 * @param {string} contenu - Le contenu HTML
 * @param {function} onClose - Callback à la fermeture
 */
function ouvrirModal(titre, contenu, onClose = null) {
    // Fermer les modals existantes
    fermerToutesLesModals();

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${titre}</h2>
                <button class="btn-close" onclick="fermerModal(this)">×</button>
            </div>
            <div class="modal-body">
                ${contenu}
            </div>
        </div>
    `;
    
    modal.dataset.onClose = onClose ? onClose.toString() : '';
    document.body.appendChild(modal);
}

/**
 * Ferme une modal
 */
function fermerModal(btn) {
    const modal = btn.closest('.modal');
    if (modal) {
        const onClose = modal.dataset.onClose;
        if (onClose && window[onClose]) {
            window[onClose]();
        }
        modal.remove();
    }
}

/**
 * Ferme toutes les modals
 */
function fermerToutesLesModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.remove());
}

/**
 * Affiche un indicateur de chargement
 * @param {string} message - Le message à afficher
 */
function afficherChargement(message = 'Chargement...') {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <p>${message}</p>
        </div>
    `;
    
    loading.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: white;
    `;
    
    document.body.appendChild(loading);
    return loading;
}

/**
 * Cache l'indicateur de chargement
 */
function cacherChargement() {
    const loading = document.querySelector('.loading-overlay');
    if (loading) {
        loading.remove();
    }
}

/**
 * Confirmation avec style personnalisé
 * @param {string} message - Le message de confirmation
 * @param {string} title - Le titre (optionnel)
 * @returns {Promise<boolean>} True si confirmé
 */
function confirmerAction(message, title = 'Confirmation') {
    return new Promise((resolve) => {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 400px;">
                <div class="modal-header">
                    <h2>${title}</h2>
                    <button class="btn-close" onclick="fermerModal(this)">×</button>
                </div>
                <div class="modal-body">
                    <p>${message}</p>
                </div>
                <div class="modal-footer">
                    <button onclick="confirmerModal(true)" class="btn-action danger">Confirmer</button>
                    <button onclick="confirmerModal(false)" class="btn-action secondaire">Annuler</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        window.confirmerModal = function(result) {
            fermerModal(modal.querySelector('.btn-close'));
            resolve(result);
        };
    });
}

/**
 * Redirige vers une page avec délai optionnel
 * @param {string} url - L'URL de destination
 * @param {number} delai - Délai en millisecondes
 */
function rediriger(url, delai = 0) {
    if (delai > 0) {
        setTimeout(() => {
            window.location.href = url;
        }, delai);
    } else {
        window.location.href = url;
    }
}

/**
 * Copie du texte dans le presse-papier
 * @param {string} text - Le texte à copier
 */
function copierDansPressePapier(text) {
    navigator.clipboard.writeText(text).then(() => {
        afficherNotification('Texte copié !', 'success');
    }).catch(() => {
        // Fallback pour les anciens navigateurs
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        afficherNotification('Texte copié !', 'success');
    });
}

/**
 * Défilement fluide vers un élément
 * @param {string} elementId - L'ID de l'élément
 */
function defilerVers(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Formate une durée en minutes vers un format lisible
 * @param {number} minutes - Durée en minutes
 * @returns {string} Durée formatée
 */
function formaterDuree(minutes) {
    if (minutes < 60) {
        return `${minutes} min`;
    } else {
        const heures = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins > 0 ? `${heures}h${mins}` : `${heures}h`;
    }
}

/**
 * Calcule la différence entre deux dates
 * @param {string} date1 - Première date
 * @param {string} date2 - Deuxième date
 * @returns {object} Différence en jours, heures, minutes
 */
function calculerDifferenceDates(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diff = Math.abs(d2 - d1);
    
    const jours = Math.floor(diff / (1000 * 60 * 60 * 24));
    const heures = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return { jours, heures, minutes };
}

/**
 * Génère un ID unique
 * @returns {number} ID unique basé sur le timestamp
 */
function genererIdUnique() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

/**
 * Échappe les caractères HTML pour prévenir les XSS
 * @param {string} str - Chaîne à échapper
 * @returns {string} Chaîne échappée
 */
function echapperHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/**
 * Validation de formulaire générique
 * @param {HTMLFormElement} form - Le formulaire à valider
 * @returns {boolean} True si valide
 */
function validerFormulaire(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let valide = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            valide = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return valide;
}

/**
 * Réinitialise un formulaire
 * @param {HTMLFormElement} form - Le formulaire à réinitialiser
 */
function reinitialiserFormulaire(form) {
    form.reset();
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.error-message').forEach(el => el.remove());
}

/**
 * Met en majuscule la première lettre
 * @param {string} str - Chaîne à formater
 * @returns {string} Chaîne formatée
 */
function premiereLettreMajuscule(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Formatte un nom propre (première lettre de chaque mot en majuscule)
 * @param {string} str - Chaîne à formater
 * @returns {string} Chaîne formatée
 */
function formaterNomPropre(str) {
    return str.replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
}

// =============================================
// GESTION DES THÈMES
// =============================================

/**
 * Change le thème de l'application
 * @param {string} theme - Le nom du thème
 */
function changerTheme(theme) {
    document.body.className = `theme-${theme}`;
    localStorage.setItem('sugu_theme', theme);
    
    // Mettre à jour les options de couleur actives
    document.querySelectorAll('.color-option').forEach(option => {
        option.classList.remove('active');
    });
    
    const activeOption = document.querySelector(`.color-option[data-color="${theme}"]`);
    if (activeOption) {
        activeOption.classList.add('active');
    }
    
    afficherNotification(`Thème ${theme} appliqué !`, 'success');
}

/**
 * Charge le thème sauvegardé
 */
function chargerTheme() {
    const themeSauvegarde = localStorage.getItem('sugu_theme') || 'red';
    changerTheme(themeSauvegarde);
}

// =============================================
// GESTION DES LANGUES
// =============================================

/**
 * Change la langue de l'application
 * @param {string} langue - Le code de langue
 */
function changerLangue(langue) {
    document.querySelectorAll('.checkmark').forEach(check => {
        check.classList.remove('active');
    });
    
    const checkElement = document.getElementById(`check-${langue}`);
    if (checkElement) {
        checkElement.classList.add('active');
    }
    
    localStorage.setItem('sugu_langue', langue);
    
    const langues = {
        'fr': 'Français',
        'en': 'English',
        'es': 'Español'
    };
    
    afficherNotification(`Langue changée: ${langues[langue]}`, 'success');
}

/**
 * Charge la langue sauvegardée
 */
function chargerLangue() {
    const langueSauvegarde = localStorage.getItem('sugu_langue') || 'fr';
    changerLangue(langueSauvegarde);
}

// =============================================
// ANIMATIONS CSS DYNAMIQUES
// =============================================

// Ajouter les animations CSS globales
const styleAnimations = document.createElement('style');
styleAnimations.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(0.95); opacity: 0.7; }
        50% { transform: scale(1.1); opacity: 1; }
        100% { transform: scale(0.95); opacity: 0.7; }
    }
    
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3px); }
    }
    
    .loading-spinner {
        border: 4px solid #f3f3f3;
        border-top: 4px solid #3498db;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        animation: spin 2s linear infinite;
        margin-bottom: 15px;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .notification {
        animation: slideInRight 0.3s ease;
    }
    
    .notification.hiding {
        animation: slideOutRight 0.3s ease;
    }
`;

// Ajouter les styles au document
if (!document.querySelector('#global-animations')) {
    styleAnimations.id = 'global-animations';
    document.head.appendChild(styleAnimations);
}

// =============================================
// INITIALISATION AU CHARGEMENT DE LA PAGE
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Charger le thème et la langue
    chargerTheme();
    chargerLangue();
    
    // Gestion des clics externes pour les menus déroulants
    document.addEventListener('click', function(event) {
        // Fermer les menus déroulants
        const menus = document.querySelectorAll('.dropdown-menu.show');
        menus.forEach(menu => {
            if (!menu.contains(event.target) && !event.target.closest('.menu-btn')) {
                menu.classList.remove('show');
            }
        });
        
        // Fermer les modals en cliquant à l'extérieur
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.remove();
            }
        });
    });
    
    // Gestion de la touche Échap
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            fermerToutesLesModals();
            
            const menus = document.querySelectorAll('.dropdown-menu.show');
            menus.forEach(menu => menu.classList.remove('show'));
        }
    });
    
    console.log('✅ SUGU TELIMANI - Scripts chargés avec succès');
});

// =============================================
// EXPORT DES FONCTIONS POUR UTILISATION GLOBALE
// =============================================

// Rend les fonctions disponibles globalement
window.afficherNotification = afficherNotification;
window.formatPrix = formatPrix;
window.formatDate = formatDate;
window.genererCodeCommande = genererCodeCommande;
window.getStatutText = getStatutText;
window.validerEmail = validerEmail;
window.validerTelephone = validerTelephone;
window.validerNINA = validerNINA;
window.validerMotDePasse = validerMotDePasse;
window.sauvegarderDonnees = sauvegarderDonnees;
window.chargerDonnees = chargerDonnees;
window.ouvrirModal = ouvrirModal;
window.fermerModal = fermerModal;
window.fermerToutesLesModals = fermerToutesLesModals;
window.afficherChargement = afficherChargement;
window.cacherChargement = cacherChargement;
window.confirmerAction = confirmerAction;
window.rediriger = rediriger;
window.copierDansPressePapier = copierDansPressePapier;
window.defilerVers = defilerVers;
window.formaterDuree = formaterDuree;
window.calculerDifferenceDates = calculerDifferenceDates;
window.genererIdUnique = genererIdUnique;
window.echapperHTML = echapperHTML;
window.validerFormulaire = validerFormulaire;
window.reinitialiserFormulaire = reinitialiserFormulaire;
window.premiereLettreMajuscule = premiereLettreMajuscule;
window.formaterNomPropre = formaterNomPropre;
window.changerTheme = changerTheme;
window.chargerTheme = chargerTheme;
window.changerLangue = changerLangue;
window.chargerLangue = chargerLangue;