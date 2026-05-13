function cafe() {
    fetch (dados.json())
    .then(response => response.json())
    .then(dadinho => {
        document.getElementById('destino').innerText=
        'nome: ' + dadinho.nome + 'I' + dadinho.idade + 'I' + dadinho.cidade;
    })
}