function showAdmin(){
  document.getElementById('adminForm').classList.add('show');
  document.getElementById('userForm').classList.remove('show');
}

function showUser(){
  document.getElementById('userForm').classList.add('show');
  document.getElementById('adminForm').classList.remove('show');
}

function adminLogin(){
  const email = document.getElementById('adminEmail').value.trim();
  const pass = document.getElementById('adminPass').value.trim();

  // simple admin credentials 
  if(email === 'admin@gmail.com' && pass === 'admin123'){
    localStorage.setItem('role','admin');
    window.location.href = 'admin/admin-dashboard.html';
  } else {
    alert('Invalid Admin Credentials!');
  }
}

function userLogin(){
  const email = document.getElementById('userEmail').value.trim();
  const pass = document.getElementById('userPass').value.trim();

    const users = JSON.parse(localStorage.getItem('users')) || [];    
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
    if(user){
      localStorage.setItem('role','user');
      localStorage.setItem('loggedUser', JSON.stringify(user));
      window.location.href = 'user/user-dashboard.html';
    } else {
      alert('Invalid User Credentials!');
    }
}

/* Ensure forms are hidden initially (for accessibility) */
document.addEventListener('DOMContentLoaded', ()=>{
  // default: show user form
  showAdmin();
});
