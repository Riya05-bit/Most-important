let navbar = document.getElementsByClassName('Nav')[0]; 
let link = document.getElementsByClassName('HomeLink')[0]; 

window.onscroll = () => {
  if (window.scrollY > 0) {
    navbar.style.backgroundImage = "url('https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29sb3JzfGVufDB8fDB8fHww')";
    navbar.style.color="white";
    link.style.color="white";
    navbar.style.fontWeight="Bold";
  } else {
    navbar.style.backgroundImage = 'none';
    navbar.style.color = 'Black';
    link.style.color='Black';
    navbar.style.fontWeight='400';
  }
};
