const BASE_URL = "https://hacker-news.firebaseio.com/v0";

async function getNewStories() {

    try {
        const response = await fetch(`${BASE_URL}/newstories.json`);
        if (!response.ok) {
            throw new Error("Erreur lors de la récupération des nouvelles histoires");
        }
        return await response.json();
    } catch (error) {
        console.error("Erreur getNewStories:", error);
        return [];
    }

}

async function getJobStories() {

    try {
        const response = await fetch(`${BASE_URL}/jobstories.json`);
        if (!response.ok) {
            throw new Error("Erreur lors de la récupération des emplois");
        }
        return await response.json();
    } catch (error) {
        console.error("Erreur getJobStories:", error);
        return [];
    }

}

async function getPollStories() {

    try {
        const response = await fetch(`${BASE_URL}/showstories.json`);
        if (!response.ok) {
            throw new Error("Erreur lors de la récupération des sondages");
        }
        return await response.json();
    } catch (error) {
        console.error("Erreur getPollStories:", error);
        return [];
    }

}

async function getItem(id) {

    if (cache[id]) {
        return cache[id];
    }

    try {
        const response = await fetch(`${BASE_URL}/item/${id}.json`);
        if (!response.ok) {
            throw new Error("Erreur lors de la récupération de l'article");
        }
        const data = await response.json();

        cache[id] = data;

        return data;
    } catch (error) {
        console.error("Erreur getItem:", error);
        return null;
    }

}