function showScreen(id, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');

  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('active','active-green','active-purple','active-amber');
  });

  const activeClass = {
    'login': 'active',
    'dashboard': 'active',
    'report': 'active-green',
    'rewards': 'active-amber',
    'map': 'active-purple',
    'admin': 'active',
    'arch': 'active-purple'
  };

  btn.classList.add(activeClass[id] || 'active');
}

document.querySelectorAll('.report-type-card').forEach(c => {
  c.addEventListener('click', () => {
    document.querySelectorAll('.report-type-card').forEach(x => x.classList.remove('selected'));
    c.classList.add('selected');
  });
});
