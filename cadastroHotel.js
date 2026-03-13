const apiHoteis = 'http://localhost:5283/api/Hoteis';
const form = document.getElementById('cadastroHotel');
const cardHoteis = document.getElementById('card_hoteis');

form.addEventListener('submit', cadastrarHotel);

async function cadastrarHotel(event) {
       event.preventDefault();
    const nome = document.getElementById('nome').value;
    const cidade = document.getElementById('cidade').value;
    const qtdEstrelas = document.getElementById('qtdEstrelas').value;

    const hotelData = {
        nome: nome,
        cidade: cidade,
        qtdEstrelas: qtdEstrelas
    };
    try {
        const response = await fetch(apiHoteis, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(hotelData)
        });
        if (response.ok) {
            alert('Hotel cadastrado com sucesso!');
            // Limpar os campos do formulário
            document.getElementById('nome').value = '';
            document.getElementById('cidade').value = '';
            document.getElementById('qtdEstrelas').value = '';
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Ocorreu um erro ao cadastrar o hotel. Tente novamente.');
    }
}

async function carregarHoteis() {
     
    try {
        const response = await fetch(apiHoteis);
        if (response.ok) {
            const hoteis = await response.json();
            const cardHoteis = document.getElementById('card_hoteis');
            cardHoteis.innerHTML = '';
            hoteis.forEach(hotel => {
                const hotelCard = `
                    <div class="hotel-card">
                        <h3>${hotel.nome}</h3>
                        <p>Cidade: ${hotel.cidade}</p>
                        <p>Número de Estrelas: ${hotel.qtdEstrelas}</p>
                    </div>
                `;
                cardHoteis.innerHTML += hotelCard;
            });
        } else {
            alert('Erro ao carregar hotéis. Tente novamente.');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Ocorreu um erro ao carregar os hotéis. Tente novamente.');
    }
}

carregarHoteis();
