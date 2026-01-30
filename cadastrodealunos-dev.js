const nome = document.getElementById("nome");
const idade = document.getElementById("idade");
const preview = document.getElementById("preview");
const lista = document.getElementById("lista");
const salvar = document.getElementById("salvar");
const limpar = document.getElementById("limpar");

function atualizarPreview() {
  if (nome.value && idade.value) {
    preview.textContent = `Nome: ${nome.value} | Idade: ${idade.value}`;
  } else {
    preview.textContent = 'Preencha os campos para ver o preview...';
  }
}

nome.addEventListener('input', atualizarPreview);
idade.addEventListener('input', atualizarPreview);

salvar.addEventListener('click', () => {
  if (!nome.value || !idade.value) {
    alert('Preencha todos os campos!');
    return;
  }

  const li = document.createElement('li');
  li.textContent = `Nome: ${nome.value} | Idade: ${idade.value}`;

  const btn = document.createElement('button');
  btn.textContent = '❌';
  btn.classList.add('remove');

  btn.onclick = () => li.remove();

  li.appendChild(btn);
  lista.appendChild(li);

  nome.value = '';
  idade.value = '';
  preview.textContent = 'Preencha os campos para ver o preview...';
});

limpar.addEventListener('click', () => {
  lista.innerHTML = '';
});
