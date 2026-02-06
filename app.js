fetch("data.json")
.then(res => res.json())
.then(data => {

  avatar.src = data.avatar;
  name.textContent = data.name;
  bio.textContent = data.bio;
  desc.textContent = data.description;

  const linksContainer = document.getElementById("links");
  const socialsContainer = document.getElementById("socials");

  /* ===== Liens principaux ===== */
  data.links.forEach(link => {

    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank";
    a.className = "link";

    if(link.icon){
      const img = document.createElement("img");
      img.src = link.icon;
      a.appendChild(img);
    }

    const span = document.createElement("span");
    span.textContent = link.title;

    a.appendChild(span);
    linksContainer.appendChild(a);
  });

  /* ===== Réseaux sociaux ===== */
  data.socials.forEach(s => {
    const a = document.createElement("a");
    a.href = s.url;
    a.target = "_blank";
    a.innerHTML = `<i class="${s.icon}"></i>`;
    socialsContainer.appendChild(a);
  });

});
