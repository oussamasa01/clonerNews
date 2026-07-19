async function showComments(post, card) {

    const oldComments = card.querySelector(".comments-container");

    if (oldComments) {
        oldComments.remove();
        return;
    }

    if (!post.kids) {
        alert("No comments");
        return;
    }

    const commentsContainer = document.createElement("div");
    commentsContainer.className = "comments-container";

    const comments = await Promise.all(

        post.kids.map(function (id) {
            return getItem(id);
        })

    );

    comments.sort(function (a, b) {
        return b.time - a.time;
    });

    for (const comment of comments) {

        const commentBox = document.createElement("div");
        commentBox.className = "comment";

        commentBox.innerHTML = `
            <p><strong>${comment.by || "Unknown"}</strong></p>
            <p>${comment.text || ""}</p>
        `;

        commentsContainer.appendChild(commentBox);

    }

    card.appendChild(commentsContainer);

}