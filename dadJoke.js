async function getJoke() {
  const response = await fetch('https://icanhazdadjoke.com', {
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  });
  const data = await response.json();
  document.getElementById("joke").textContent = data.joke;
  console.log(data);
}

function dadJoke() {
  const skeleton = document.getElementById("skeleton");
  const content = document.getElementById("content");
  const image = content.querySelector("img");

  skeleton.style.display = "block";
  content.classList.add("hidden");
  image.src = `https://picsum.photos/300/180?t=${new Date().getTime()}`;

  getJoke();
  setTimeout(() => {
    skeleton.style.display = "none";
    content.classList.remove("hidden");
  }, 2000);
}

