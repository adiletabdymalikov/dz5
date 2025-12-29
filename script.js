function applyTransformations() {
    const rotateX = document.querySelector('#rotateX').value || 0;
    const rotateY = document.querySelector('#rotateY').value || 0;
    const rotateZ = document.querySelector('#rotateZ').value || 0;

    const translateX = document.querySelector('#translateX').value || 0;
    const translateY = document.querySelector('#translateY').value || 0;
    const translateZ = document.querySelector('#translateZ').value || 0;
    const title = document.querySelector('#t');
    const top = document.querySelector('#top').value || 0;
    const changename = document.querySelector('#changename').value || 0;
    const flag = document.querySelector('#flag');

   title.textContent = changename;
    flag.style.top = `${top}px`;
t.style.title = `${changename}.png`;
    flag.style.transform = 
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) 
         translate3d(${translateX}px, ${translateY}px, ${translateZ}px)`;
}
let rotateX = 0, rotateY = 0;
$("#rotateX").ready(function () {
    rotateX += 2700;
    $(".cube").css(
        "transform", `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` );});
$("#rotateY").ready(function () {
    rotateY += 900;
    $(".cube").css(
        "transform", `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` );});

$("#cube").ready(function () {
    $(".cube").css("top", "200px"); 
});
