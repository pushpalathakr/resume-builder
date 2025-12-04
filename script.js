function generate() {
  n.innerText = name.value;
  e.innerText = email.value;
  p.innerText = phone.value;
  edu.innerText = education.value;
  pro.innerText = projects.value;

  // Skills as chips
  s.innerHTML = "";
  skills.value.split(",").forEach(skill => {
    let span = document.createElement("span");
    span.innerText = skill.trim();
    s.appendChild(span);
  });
}

function download() {
  window.print();
}

// Photo upload
function loadPhoto(event) {
  let img = document.getElementById("profilePic");
  img.src = URL.createObjectURL(event.target.files[0]);
  img.style.display = "block";
}

// Theme toggle
function toggleTheme() {
  document.documentElement.classList.toggle("dark");
}
