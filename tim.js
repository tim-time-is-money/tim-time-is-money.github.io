const byId = id => document.getElementById(id);
const hours = byId('hours'), mode = byId('breakMode'), demo = byId('demo');
function update() {
  const unpaid = mode.getAttribute('aria-pressed') === 'true';
  const paid = Number(hours.value) - (unpaid ? 0.5 : 0);
  mode.textContent = unpaid ? 'Unpaid ⇄' : 'Paid ⇄';
  byId('length').textContent = hours.value + 'h';
  byId('duration').textContent = paid + 'h paid';
  byId('gross').textContent = '$' + (20 * paid).toFixed(2);
  byId('preview').style.setProperty('--arc', paid * 10 + '%');
}
mode.onclick = () => {
  mode.setAttribute('aria-pressed', String(mode.getAttribute('aria-pressed') !== 'true'));
  update();
};
hours.oninput = update;
byId('login').onclick = () => demo.showModal();
byId('guest').onclick = () => {
  demo.close();
  byId('preview').scrollIntoView({block:'center'});
  hours.focus({preventScroll:true});
};
update();
