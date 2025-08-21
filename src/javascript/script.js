$(document).ready(function (){
    $('#mobile_btn').on('click', function (){
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });
});

let btnNext = document.querySelector('.next')
let btnBack = document.querySelector('.back')

let conte = document.querySelector('.conte')
let list = document.querySelector('.list')

btnNext.onclick = () => moveItemsOnClick('next')
btnBack.onclick = () => moveItemsOnClick('back')

function moveItemsOnClick(type){
    let listItems = document.querySelectorAll('.list .list-item')

    console.log(listItems)

    if(type == 'next'){
        list.prepend(listItems[(7)])
        conte.classList.add('next')
    
    }else{
        list.prepend(listItems[(7)])
        conte.classList.add('back')
    }
}


