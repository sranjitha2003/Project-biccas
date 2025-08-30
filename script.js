const open = document.querySelector(".open-menu");
const close = document.querySelector(".close-menu");
const sidenav = document.querySelector(".sidenav");

open.addEventListener("click",() =>{
	sidenav.classList.add('open');
	close.style.display = 'block';
	open.style.display = 'none';
})

close.addEventListener("click",() =>{
	sidenav.classList.remove('open');
	open.style.display = 'block';
	close.style.display = 'none';
})

function toggle(){
	var blur = document.getElementById('blur');
	blur.classList.toggle('active')
	var sidenav = document.getElementById('sidenav');
	sidenav.classList.toggle('active');
}