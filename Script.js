const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const text = document.getElementById("text");

noBtn.addEventListener("mouseover", ()=>{
  const x = Math.random()*300 - 200;
  const y = Math.random()*300 - 200;
  noBtn.style.transform = `translate(${x}px,${y}px)`;
});

yesBtn.addEventListener("click", ()=>{
  text.innerHTML = "Yayyy 😘💖<br>Now this rose & my heart are yours forever 🌹";
  yesBtn.style.display="none";
  noBtn.style.display="none";
});