// Gestion des indicateurs de chargement
function showLoadingIndicator() {

    const loadMoreButton = document.getElementById("load-more");
    
    if (!document.getElementById("loading-spinner")) {
        
        const spinner = document.createElement("div");
        spinner.id = "loading-spinner";
        spinner.className = "loading-spinner";
        spinner.textContent = "Chargement...";
        
        loadMoreButton.parentNode.insertBefore(spinner, loadMoreButton);
        
    }
    
}

function hideLoadingIndicator() {

    const spinner = document.getElementById("loading-spinner");
    
    if (spinner) {
        spinner.remove();
    }
    
}

function showErrorMessage(message) {

    const errorBox = document.createElement("div");
    errorBox.className = "error-message";
    errorBox.textContent = message;
    
    const main = document.querySelector("main");
    main.insertBefore(errorBox, main.firstChild);
    
    // Supprimer le message d'erreur après 5 secondes
    setTimeout(function () {
        errorBox.remove();
    }, 5000);
    
}
