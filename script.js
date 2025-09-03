const textarea = document.getElementById("textarea");
const counter = document.getElementById("counter");

textarea.addEventListener('input', ()=>{
    const charCount = textarea.value.length;
    counter.textContent = `${charCount} characters`
});