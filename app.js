let btnUp = document.querySelector('.btn_up');
let btnDown = document.querySelector('.btn_down');
let passwordBody = document.querySelector('#pass_toggler');
let passwordInput = document.querySelector('#password_input');


btnUp.addEventListener('click',function(){
    btnUp.classList.add('active');
    btnDown.classList.add('active');
    passwordInput.type ='text';
});


btnDown.addEventListener('click',function(){
    btnUp.classList.remove('active');
    btnDown.classList.remove('active');
    passwordInput.type ='password';
});

let sun = document.querySelector('.sun');
let moon = document.querySelector('.moon');


sun.addEventListener('click',function(){
    sun.classList.add('test');
    moon.classList.add('test');
    passwordBody.classList.add('dark_body');
})
moon.addEventListener('click',function(){
    sun.classList.remove('test');
    moon.classList.remove('test');
     passwordBody.classList.remove('dark_body');
})