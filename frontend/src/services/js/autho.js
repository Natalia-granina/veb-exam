const login_f = document.getElementById('login_form');
  const registr_f = document.getElementById('registr_form');
  const show_reg = document.getElementById('show_registr');
  const show_log = document.getElementById('show_login');

  show_reg.addEventListener('click', (e) => {
    e.preventDefault();
    login_f.classList.add('hidden');
    registr_f.classList.remove('hidden');
  });

  show_log.addEventListener('click', (e) => {
    e.preventDefault();
    registr_f.classList.add('hidden');
    login_f.classList.remove('hidden');
  });