const cardHoteis = document.getElementById("card_hoteis");
const apiHoteis = "http://localhost:5283/api/Hoteis";

async function carregarHoteis() {
  try {
    const response = await fetch(apiHoteis);
    if (response.ok) {
      const hoteis = await response.json();
      const cardHoteis = document.getElementById("card_hoteis");
      cardHoteis.innerHTML = "";
      hoteis.forEach((hotel) => {
        const hotelCard = `
                    <div class="hotel-card">
                        <h3>${hotel.nome}</h3>
                        <p>Cidade: ${hotel.cidade}</p>
                        <p>Número de Estrelas: ${hotel.qtdEstrelas}</p>
                        <button onclick="mostrarDetalhes(${hotel.id})">Ver Detalhes</button>
                        <div id="detalhes_hotel_${hotel.id}" style="display: none;">
                            <p>Endereço: ${hotel.endereco}</p>
                            <p>Telefone: ${hotel.telefone}</p>
                        </div>
                    </div>
                `;
        cardHoteis.innerHTML += hotelCard;
      });
    } else {
      alert("Erro ao carregar hotéis. Tente novamente.");
    }
  } catch (error) {
    console.error("Erro:", error);
    alert("Ocorreu um erro ao carregar os hotéis. Tente novamente.");
  }
}
async function mostrarDetalhes(hotelId) {
  const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
    if (detalhesDiv.style.display === "none") { 
        detalhesDiv.style.display = "block";
    } else {
        detalhesDiv.style.display = "none";
    }
}
carregarHoteis();
