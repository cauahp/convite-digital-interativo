import { MAXIMO_ACOMPANHANTES } from './confirmacao.js';

const controladores = new WeakMap();

/** Uma única inicialização e um único contêiner para todos os campos dinâmicos. */
export function configurarFormularioConfirmacao(dom, aoConfirmar) {
  const {
    formularioConfirmacao: formulario,
    nomeConvidado: campoNome,
    quantidadeAcompanhantes: contador,
    containerAcompanhantes: container,
    botaoDiminuirAcompanhantes: diminuir,
    botaoAumentarAcompanhantes: aumentar
  } = dom;

  if (!formulario || !campoNome || !contador || !container || !diminuir || !aumentar) return;
  if (controladores.has(formulario)) return controladores.get(formulario);

  const documento = formulario.ownerDocument;
  const nomesSalvos = [];
  const obterCamposAcompanhantes = () => [...container.querySelectorAll('.confirmacao__entrada-acompanhante')];
  const limitar = valor => {
    const numero = Number(valor);
    return Number.isFinite(numero)
      ? Math.min(MAXIMO_ACOMPANHANTES, Math.max(0, Math.trunc(numero)))
      : 0;
  };

  function validar(campo) {
    campo.setCustomValidity(campo.value.trim() ? '' : 'Por favor, preencha o nome completo.');
  }

  function atualizarAcompanhantes(valor) {
    obterCamposAcompanhantes().forEach((campo, indice) => {
      nomesSalvos[indice] = campo.value;
    });

    const quantidade = limitar(valor);
    contador.value = String(quantidade);
    contador.min = '0';
    contador.max = String(MAXIMO_ACOMPANHANTES);
    diminuir.disabled = quantidade === 0;
    aumentar.disabled = quantidade === MAXIMO_ACOMPANHANTES;
    container.replaceChildren();
    container.hidden = quantidade === 0;

    const fragmento = documento.createDocumentFragment();
    for (let indice = 0; indice < quantidade; indice++) {
      const grupo = documento.createElement('div');
      grupo.className = 'confirmacao__acompanhante grupo-campo';

      const rotulo = documento.createElement('label');
      rotulo.className = 'rotulo-campo';
      rotulo.htmlFor = `acompanhante-${indice + 1}`;
      rotulo.textContent = `Nome do ${indice + 1}º acompanhante`;

      const entrada = documento.createElement('input');
      entrada.id = rotulo.htmlFor;
      entrada.name = `acompanhante-${indice + 1}`;
      entrada.type = 'text';
      entrada.className = 'entrada-campo confirmacao__entrada-acompanhante';
      entrada.placeholder = `Nome do ${indice + 1}º acompanhante`;
      entrada.autocomplete = 'off';
      entrada.required = true;
      entrada.value = nomesSalvos[indice] || '';

      grupo.append(rotulo, entrada);
      fragmento.append(grupo);
    }
    container.append(fragmento);
  }

  diminuir.addEventListener('click', () => atualizarAcompanhantes(limitar(contador.value) - 1));
  aumentar.addEventListener('click', () => atualizarAcompanhantes(limitar(contador.value) + 1));
  contador.addEventListener('input', () => atualizarAcompanhantes(contador.value));
  contador.addEventListener('change', () => atualizarAcompanhantes(contador.value));
  campoNome.addEventListener('input', () => validar(campoNome));
  container.addEventListener('input', evento => {
    if (evento.target.matches('.confirmacao__entrada-acompanhante')) {
      validar(evento.target);
    }
  });

  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    // Revalida também valores alterados por preenchimento automático ou outro script.
    atualizarAcompanhantes(contador.value);
    const campos = obterCamposAcompanhantes();
    [campoNome, ...campos].forEach(validar);
    if (!formulario.reportValidity()) return;
    aoConfirmar({
      nome: campoNome.value.trim(),
      nomesAcompanhantes: campos.map(campo => campo.value.trim())
    });
  });

  formulario.addEventListener('reset', () => queueMicrotask(() => {
    nomesSalvos.length = 0;
    container.replaceChildren();
    campoNome.setCustomValidity('');
    atualizarAcompanhantes(0);
  }));

  const controlador = { atualizarAcompanhantes };
  controladores.set(formulario, controlador);
  atualizarAcompanhantes(contador.value);
  return controlador;
}
