const form = document.getElementById('form');
const sentDiv = document.getElementById('sentDiv');
const myModal = new bootstrap.Modal(document.getElementById('myModal'), options)

form.addEventListener('submit',function (e){
    e.preventDefault();
    form.style.display = "none";
    sentDiv.style.display = "flex";
});