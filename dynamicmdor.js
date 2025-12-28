function redirect(){
    alert("ca marche");
}
const hambou = document.querySelector('.hambou');
const mobilemenu = document.querySelector('.mobilemenu');
hambou.addEventListener('click' ,() => {
   mobilemenu.classList.toggle('active') ; 
})
;