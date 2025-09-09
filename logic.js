let Nobtn = document.getElementById('no')
let Yesbtn = document.querySelector('.yes')
let content = document.querySelector('.content')

function yes(){
let img = document.getElementById('img')
img.src = 'pic3.webp'
img.style.width = '220px'
img.style.height = '220px'
content.innerHTML = 'YES!!! I KNEW IT!'

}
 function no(){
    Nobtn.style.position='fixed'
    let x = Math.floor( Math.random() * (window.innerWidth - Nobtn.offsetWidth  ));
    let y = Math.floor( Math.random() * (window.innerHeight - Nobtn.offsetHeight  ));
    Nobtn.style.right = x + 'px'
    Nobtn.style.bottom = y + 'px'
    content.innerHTML = 'NONONONONONO THINK AGAIN!! please...'
    let img = document.getElementById('img')
    img.src = 'pic2.webp'
    img.style.width = '430px'
    img.style.height = '300px'
}

