let pskBtn = document.querySelector('.passwordToggler');
let inputPassword = document.querySelector('#passwordSection input');

pskBtn.addEventListener('click', () => {
  if (inputPassword.type == 'password') {
    inputPassword.type = 'text';
    pskBtn.innerHTML = `<i class="bi bi-eye"></i>`;
  } else {
    inputPassword.type = 'password';
    pskBtn.innerHTML = `<i class="bi bi-eye-slash"></i>`;
  }
});
