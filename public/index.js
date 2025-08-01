let likeBtns = document.getElementsByClassName("likeBtn");
let longueur = likeBtns.length;

let likeIcons = document.getElementsByClassName("likeIcon");

for (let i = 0; i < longueur; i++) {
  likeBtns[i].addEventListener("click", function () {
    let likestate = likeIcons[i].getAttribute("id");
    if (likestate === "noliked") {
      likeBtns[i].innerHTML = `
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          class="bi bi-heart-fill likeIcon"
          viewBox="0 0 16 16"
          id="liked"
        >
          <path
            fill="dark"
            d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"
          />
        </svg>
      `;
    } else {
      likeBtns[i].innerHTML = `
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          class="bi bi-heart likeIcon"
          viewBox="0 0 16 16"
          id="noliked"
        >
          <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.920 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.280 8.717 2.010zM8 15C-7.333 4.868 3.279-3.040 7.824 1.143q.090.083.176.171a3 3 0 0 1 .176-.170C12.720-3.042 23.333 4.867 8 15" />
        </svg>
      `;
    }
  });
}
