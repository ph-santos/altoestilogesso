const chk = document.getElementById('chk')
const main = document.getElementById('main')

chk.addEventListener('change', () => {
  main.classList.toggle('dark')
  document.body.classList.toggle('dark')
})

// Alternância com transição suave

const opcoesFormulario = document.querySelectorAll('.opcao-formulario')
const paineisFormulario = document.querySelectorAll('.formulario-painel')
const areaFormularios = document.querySelector('.formularios-paineis')

opcoesFormulario.forEach((botao) => {
  botao.addEventListener('click', () => {
    const formularioSelecionado = botao.dataset.formulario
    const painelAtual = document.querySelector('.formulario-painel.ativo')
    const proximoPainel = document.getElementById(formularioSelecionado)

    if (!proximoPainel || painelAtual === proximoPainel) return

    // Registra a altura atual
    areaFormularios.style.height = `${painelAtual.offsetHeight}px`

    // Atualiza os botões
    opcoesFormulario.forEach((opcao) => {
      opcao.classList.toggle('ativo', opcao === botao)
    })

    // Troca os formulários
    paineisFormulario.forEach((painel) => {
      painel.classList.remove('ativo')
    })

    proximoPainel.classList.add('ativo')

    // Mede a altura do novo formulário
    const novaAltura = proximoPainel.offsetHeight

    // Anima a mudança de altura
    requestAnimationFrame(() => {
      areaFormularios.style.height = `${novaAltura}px`
    })

    // Libera a altura automática ao terminar
    areaFormularios.addEventListener('transitionend', function finalizar(event) {
      if (event.propertyName === 'height') {
        areaFormularios.style.height = 'auto'
        areaFormularios.removeEventListener('transitionend', finalizar)
      }
    })
  })
})
