const form = document.querySelector("#comment-form");
const nameInput = document.querySelector("#name");
const commentInput = document.querySelector("#comment");
const commentsList = document.querySelector("#comments-list");
const errorMessage = document.querySelector("#error-message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const commentText = commentInput.value.trim();

    if (name.length < 2) {
        errorMessage.textContent =
            "Le nom doit contenir au moins 2 caractères.";

        errorMessage.classList.add("visible");

        return;
    }

    if (commentText.length < 10) {
        errorMessage.textContent =
            "Le commentaire doit contenir au moins 10 caractères.";

        errorMessage.classList.add("visible");

        return;
    }

    errorMessage.textContent = "";
    errorMessage.classList.remove("visible");

    const comment = document.createElement("article");
    comment.classList.add("comment");

    const author = document.createElement("p");
    author.classList.add("comment-author");
    author.textContent = name;

    const text = document.createElement("p");
    text.classList.add("comment-text");
    text.textContent = commentText;

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    deleteButton.type = "button";
    deleteButton.textContent = "🗑️ Supprimer";

    deleteButton.addEventListener("click", function () {
        comment.remove();
    });

    comment.appendChild(author);
    comment.appendChild(text);
    comment.appendChild(deleteButton);

    commentsList.appendChild(comment);

    form.reset();
});