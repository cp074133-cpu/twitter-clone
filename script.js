const textarea = document.querySelector("textarea");
const postBtn = document.getElementById("postBtn");
const feed = document.querySelector("main");

textarea.addEventListener("input", () => {
  postBtn.classList.toggle("disabled", textarea.value.trim() === "");
});

postBtn.addEventListener("click", () => {
  if (textarea.value.trim() === "") return;

  const post = document.createElement("div");
  post.className = "p-3 border-bottom post-hover";

  post.innerHTML = `
    <div class="d-flex">
      <div class="bg-info rounded-circle text-white d-flex align-items-center justify-content-center"
           style="width:40px;height:40px;">C</div>
      <div class="ms-3 w-100">
        <span class="fw-bold">Chandra Prakash</span>
        <span class="text-muted">@Chandra75126950 · now</span>
        <p class="mt-1">${textarea.value}</p>
        <div class="d-flex justify-content-between text-muted mt-2 pe-5">
          <span><i class="bi bi-chat"></i></span>
          <span><i class="bi bi-repeat"></i></span>
          <span><i class="bi bi-heart"></i></span>
          <span><i class="bi bi-bar-chart"></i></span>
        </div>
      </div>
    </div>
  `;

  feed.insertBefore(post, feed.children[3]);
  textarea.value = "";
  postBtn.classList.add("disabled");
});