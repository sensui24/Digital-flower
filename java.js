
onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };

  const text = "Happy Valentine's Day! 💖";
const target = document.getElementById("valentine-text");
let index = 0;

function typeWriter() {
    if (index < text.length) {
        target.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 120);
    }
}

setTimeout(typeWriter, 1000);
