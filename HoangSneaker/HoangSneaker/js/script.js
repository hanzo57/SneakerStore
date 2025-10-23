
// Banner auto slide + controls
let current = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.control-btn');
const left = document.querySelector('.banner-arrow.left');
const right = document.querySelector('.banner-arrow.right');
let timer = null;

function showSlide(idx){
    slides.forEach((s,i)=> s.classList.toggle('active', i===idx));
    dots.forEach((d,i)=> d.classList.toggle('active', i===idx));
    current = idx;
}

function nextSlide(){
    let nxt = (current + 1) % slides.length;
    showSlide(nxt);
}

function prevSlide(){
    let prev = (current - 1 + slides.length) % slides.length;
    showSlide(prev);
}

function startTimer(){
    timer = setInterval(nextSlide, 4000);
}

function stopTimer(){
    if(timer) clearInterval(timer);
    timer = null;
}

document.addEventListener('DOMContentLoaded', ()=>{
    // init show first
    showSlide(0);
    startTimer();
    dots.forEach((d, i)=> d.addEventListener('click', ()=> { stopTimer(); showSlide(i); startTimer(); }));
    left.addEventListener('click', ()=> { stopTimer(); prevSlide(); startTimer(); });
    right.addEventListener('click', ()=> { stopTimer(); nextSlide(); startTimer(); });

    // back to top
    const topBtn = document.querySelector('.top-btn');
    window.addEventListener('scroll', ()=>{
        if(window.scrollY > 300) topBtn.style.display = 'block';
        else topBtn.style.display = 'none';
    });
    topBtn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
});
