function createPostCard(post) {

    const card = document.createElement("div");
    card.className = "post";

    const badge = document.createElement("span");
    badge.className = "badge";

    if (post.type === "story") {
        badge.textContent = "📰 STORY";
    }

    if (post.type === "job") {
        badge.textContent = "💼 JOB";
    }

    if (post.type === "poll") {
        badge.textContent = "📊 POLL";
    }

    const title = document.createElement("h3");
    title.textContent = post.title || "No title";

    const author = document.createElement("p");
    author.textContent = `By : ${post.by || "Unknown"}`;

    const date = document.createElement("p");

    const postDate = new Date(post.time * 1000);

    date.textContent = postDate.toLocaleString();

    card.appendChild(badge);
    card.appendChild(title);
    card.appendChild(author);
    card.appendChild(date);

    if (post.type === "story") {

        const score = document.createElement("p");
        score.textContent = `⭐ Score : ${post.score}`;

        card.appendChild(score);

    }

    if (post.url) {

        const link = document.createElement("a");

        link.href = post.url;
        link.target = "_blank";

        link.textContent = "Read article";

        card.appendChild(link);

    }

    if (post.text) {

        const text = document.createElement("p");

        text.innerHTML = post.text;

        card.appendChild(text);

    }

    const comments = document.createElement("p");

    comments.textContent = `💬 Comments : ${post.kids ? post.kids.length : 0}`;

    card.appendChild(comments);

    card.addEventListener("click", function () {

        showComments(post, card);

    });

    postsContainer.appendChild(card);

}