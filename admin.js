// admin.js - unified CRUD using localStorage 'users'
function getUsers(){ return JSON.parse(localStorage.getItem('users')) || []; }
function saveUsers(u){ localStorage.setItem('users', JSON.stringify(u)); }

/* ADD */
const addForm = document.getElementById('addUserForm');
if(addForm){
  addForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const role = document.getElementById('role').value.trim();
    const password = document.getElementById('password').value || 'user123';
    const users = getUsers();
    users.push({id: Date.now(), name, email, role, password});
    saveUsers(users);
    alert('User Added Successfully!');
    window.location.href = 'users.html';
  });
}

/* LOAD TABLE */
const tableBody = document.getElementById('userTable');
if(tableBody){
  const users = getUsers();
  if(users.length === 0){
    tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center">No users yet</td></tr>';
  } else {
    users.forEach(u=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role || ''}</td>
        <td>
          <button onclick="editUser(${u.id})" class="btn small edit">Edit</button>
          <button onclick="deleteUser(${u.id})" class="btn small danger">Delete</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  }
}

/* DELETE */
function deleteUser(id){
  if(!confirm('Delete this user?')) return;
  const users = getUsers().filter(u=>u.id !== id);
  saveUsers(users);
  alert('User Deleted');
  window.location.reload();
}

/* EDIT FLOW */
function editUser(id){
  localStorage.setItem('editUserId', id);
  window.location.href = 'edit-user.html';
}

/* FILL EDIT FORM */
const editForm = document.getElementById('editUserForm');
if(editForm){
  const id = localStorage.getItem('editUserId');
  const users = getUsers();
  const user = users.find(x=>x.id == id);
  if(!user){
    alert('User not found');
    window.location.href = 'users.html';
  } else {
    document.getElementById('edit_name').value = user.name || '';
    document.getElementById('edit_email').value = user.email || '';
    document.getElementById('edit_role').value = user.role || '';
  }

  editForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('edit_name').value.trim();
    const email = document.getElementById('edit_email').value.trim();
    const role = document.getElementById('edit_role').value.trim();
    const pwd = document.getElementById('edit_password').value;

    const idx = users.findIndex(x=>x.id == id);
    if(idx >= 0){
      users[idx].name = name;
      users[idx].email = email;
      users[idx].role = role;
      if(pwd) users[idx].password = pwd;
      saveUsers(users);
      alert('User Updated!');
      localStorage.removeItem('editUserId');
      window.location.href = 'users.html';
    } else {
      alert('Update failed');
    }
  });
}