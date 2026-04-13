async function buscarPedidos() {
  const data = document.getElementById('data').value;

  const response = await fetch(`http://localhost:3000/pedidos/data/${data}`);
  const pedidos = await response.json();

  const lista = document.getElementById('lista');
  lista.innerHTML = '';

  pedidos.forEach(p => {
    const item = document.createElement('li');

    item.innerHTML = `
      ${p.cliente} - R$ ${p.valor} - ${p.status}
      <button onclick="concluir('${p._id}')">Concluir</button>
    `;

    lista.appendChild(item);
  });
}

async function concluir(id) {
  await fetch(`http://localhost:3000/pedidos/${id}/status`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      status: 'concluido'
    })
  });

  buscarPedidos();
}