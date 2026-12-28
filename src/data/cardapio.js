export const WA = '5598970012213'

export const ATOS = [
  {
    id: 'ato-1', numero: 'ATO I', titulo: 'A abertura', cena: 'Entradas para acender a conversa',
    pratos: [
      { nome: 'Carpaccio de peixe do rio', desc: 'lâminas finas, limão-cravo, pimenta-de-cheiro e azeite de buriti' },
      { nome: 'Bolinho de caranguejo', desc: 'massa leve de macaxeira, maionese de coentro e raspas de limão' },
      { nome: 'Queijo coalho na brasa', desc: 'mel de cana, castanha de caju triturada e folhas da horta' },
      { nome: 'Caldo da noite', desc: 'o caldo que a cozinha escolhe no dia — pergunte ao garçom, ele adora contar' },
    ],
  },
  {
    id: 'ato-2', numero: 'ATO II', titulo: 'O conflito', cena: 'Pratos principais, sem pressa',
    pratos: [
      { nome: 'Peixe inteiro na brasa lenta', desc: 'peixe do dia, farofa de castanha, vinagrete morno e arroz de coco' },
      { nome: 'Moqueca escura', desc: 'peixe e camarão no dendê medido, pirão da casa e pimenta à parte' },
      { nome: 'Carne de sol da casa', desc: 'curada aqui, macaxeira na manteiga de garrafa e cebola roxa tostada' },
      { nome: 'Risoto de abóbora e queijo', desc: 'abóbora cabotiá assada, queijo coalho curado e semente crocante — o prato vegetariano da casa' },
    ],
  },
  {
    id: 'ato-3', numero: 'ATO III', titulo: 'O desfecho', cena: 'Sobremesas e o último gole',
    pratos: [
      { nome: 'Chocolate e café', desc: 'mousse densa, café coado na mesa e flor de sal' },
      { nome: 'Doce de buriti com queijo', desc: 'buriti em calda, queijo coalho grelhado e hortelã' },
      { nome: 'Sorvete de bacuri', desc: 'feito na casa, com farofa doce de castanha' },
      { nome: 'Carta de vinhos e cachaças', desc: 'rótulos escolhidos para a vela — a carta completa fica na mesa' },
    ],
  },
]

export const ELENCO = [
  ['Direção', 'a cozinha aberta, no fundo do salão'],
  ['Roteiro', 'cardápio curto, reescrito conforme o peixe do dia'],
  ['Fotografia', 'uma vela por mesa, nenhuma luz branca'],
  ['Trilha sonora', 'jazz baixo e conversa — nessa ordem de volume'],
  ['Figurino', 'venha como estiver; a casa não exige traje'],
  ['Cenário', 'salão escuro, persianas e mesas para dois, quatro e seis'],
]

export const FOTOS = [
  { src: 'images/mesa-vela.webp', legenda: 'Cena 1 — a mesa posta, antes de vocês chegarem', alt: 'Mesa de restaurante escuro com vela âmbar acesa, taças de vinho e prato servido' },
  { src: 'images/salao.webp', legenda: 'Cena 2 — o salão, minutos antes da primeira sessão', alt: 'Salão de restaurante escuro com mesas redondas e velas âmbar' },
  { src: 'images/cozinha.webp', legenda: 'Cena 3 — a cozinha em cena', alt: 'Mãos de cozinheiro finalizando um prato em cozinha escura' },
  { src: 'images/sobremesa.webp', legenda: 'Cena final — chocolate, café e a vela acabando', alt: 'Sobremesa de chocolate e café ao lado de vela acesa no escuro' },
]

export const PERGUNTAS = [
  ['Precisa reservar ou pode chegar direto?', 'Pode chegar direto, mas o salão é pequeno e escuro de propósito: são poucas mesas por sessão. Reservando pelo WhatsApp, a sua mesa já está posta — vela acesa — quando você entra.'],
  ['Quais são os horários das sessões?', 'Duas sessões por noite: às 19h e às 21h30, de terça a sábado. A cozinha recebe o último pedido meia hora antes de cada sessão terminar. Domingo e segunda a casa descansa.'],
  ['Quanto custa o jantar?', 'O valor é sob consulta e muda conforme o cardápio do dia e a carta de vinhos. Chame no WhatsApp que passamos a faixa da noite sem compromisso — sem surpresa na hora da conta.'],
  ['Tem opção vegetariana e sem glúten?', 'Tem. O risoto de abóbora é o prato vegetariano fixo do Ato II e vários pratos saem sem glúten com aviso na reserva. Conte restrições no formulário que a cozinha se prepara.'],
  ['Posso comemorar aniversário ou pedir alguém em casamento?', 'Pode — e a casa adora. Avise na reserva que preparamos a mesa do canto, a sobremesa com vela extra e o momento certo para o brinde. Sem taxa de cenário.'],
  ['Onde fica e como chego?', 'No centro de Barreirinhas, a poucos minutos a pé da beira-rio. Na confirmação da reserva enviamos o ponto exato e onde estacionar.'],
]
