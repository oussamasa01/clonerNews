// Live Updates - Affiche les nouveaux articles en temps réel
const liveContainer = document.getElementById("live-container");
let lastUpdateTime = Date.now();

async function checkForNewStories() {

    try {
        
        const stories = await getNewStories();
        
        if (stories.length > 0) {
            
            const latestStory = await getItem(stories[0]);
            
            if (latestStory && latestStory.time * 1000 > lastUpdateTime) {
                
                displayLiveUpdate(latestStory);
                lastUpdateTime = Date.now();
                
            }
            
        }
        
    } catch (error) {
        
        console.error("Erreur lors de la vérification des mises à jour en direct:", error);
        
    }
    
}

function displayLiveUpdate(story) {

    const updateBox = document.createElement("div");
    updateBox.className = "live-update";
    
    updateBox.innerHTML = `
        <span class="live-badge">🔴 LIVE</span>
        <p><strong>${story.title || "No title"}</strong></p>
        <p>By: ${story.by || "Unknown"}</p>
        <p>⭐ Score: ${story.score}</p>
    `;
    
    liveContainer.insertBefore(updateBox, liveContainer.firstChild);
    
    // Garder seulement les 5 dernières mises à jour
    while (liveContainer.children.length > 5) {
        liveContainer.removeChild(liveContainer.lastChild);
    }
    
}

// Vérifier les nouvelles histoires toutes les 5 secondes comme demandé
setInterval(checkForNewStories, 5000);
