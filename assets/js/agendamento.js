document.getElementById('formAgendamento').addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const telefone = document.getElementById('telefone').value;
  const dataInput = document.getElementById('data').value;
  const data = dataInput.split('-').reverse().join('/');
  const hora = document.getElementById('hora').value;
  const servico = document.getElementById('servico').value;

  const mensagem =
    `Olá, meu nome é ${nome}.%0A` +
    `Gostaria de agendar uma visita para orçamento.%0A` +
    `Telefone: ${telefone}%0A` +
    `Serviço: ${servico}%0A` +
    `Data: ${data}%0A` +
    `Horário: ${hora}`;

  const numeroWhatsApp = '5527999703158';

  const url = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

  window.open(url, '_blank');
});
