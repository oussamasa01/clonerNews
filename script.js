const postsContainer = document.getElementById("posts-container");
const loadMoreButton = document.getElementById("load-more");

let allPosts = [];
let currentIndex = 0;

const POSTS_PER_LOAD = 10;

async function preparePosts() {

    try {
        
        showLoadingIndicator();
        
        const stories = await getNewStories();
        const jobs = await getJobStories();
        const shows = await getPollStories();

        const ids = [
            ...stories.slice(0, 30),
            ...jobs.slice(0, 20),
            ...shows.slice(0, 20)
        ];

        const posts = await Promise.all(

            ids.map(function (id) {
                return getItem(id);
            })

        );

        allPosts = posts.filter(function (post) {

            return (
                post &&
                (
                    post.type === "story" ||
                    post.type === "job" ||
                    post.type === "poll"
                )

            );

        });

        allPosts.sort(function (a, b) {

            return b.time - a.time;

        });
        
        hideLoadingIndicator();
        
    } catch (error) {
        
        hideLoadingIndicator();
        showErrorMessage("Erreur lors du chargement des articles. Veuillez réessayer.");
        console.error("Erreur:", error);
        
    }

}

async function loadPosts() {

    try {
        
        if (allPosts.length === 0) {

            await preparePosts();

        }

        const posts = allPosts.slice(

            currentIndex,
            currentIndex + POSTS_PER_LOAD

        );

        currentIndex += POSTS_PER_LOAD;

        for (const post of posts) {

            createPostCard(post);

        }
        
    } catch (error) {
        
        showErrorMessage("Erreur lors du chargement des posts.");
        console.error("Erreur:", error);
        
    }

}

loadPosts();

loadMoreButton.addEventListener("click", loadPosts);
