// Teste da nova lógica de cálculo de margem

console.log('🧪 Testando nova lógica de cálculo de margem...\n');

// Função para calcular preço de venda baseado na margem real
function calcularPrecoVenda(custo, margem) {
  // Validar margem
  if (margem >= 1) {
    console.warn('Margem >= 100% não é permitida, usando margem máxima de 99%');
    margem = 0.99;
  }
  if (margem < 0) {
    console.warn('Margem negativa não é permitida, usando margem 0%');
    margem = 0;
  }
  
  // Nova fórmula: preço_venda = custo / (1 - margem)
  const precoVenda = custo / (1 - margem);
  
  return precoVenda;
}

// Função para validar e converter fator em margem
function converterFatorParaMargem(fator) {
  // Se o fator for <= 1, tratar como margem direta (0.30 = 30%)
  if (fator <= 1) {
    return fator;
  }
  
  // Se o fator for > 1, converter do formato antigo (2.5 = 150% markup) para margem
  // markup = fator - 1, então margem = markup / (1 + markup) = (fator - 1) / fator
  const margem = (fator - 1) / fator;
  return margem;
}

// Função para validar margem real
function calcularMargemReal(precoVenda, custo) {
  if (precoVenda <= 0) return 0;
  return (precoVenda - custo) / precoVenda;
}

// Testes com diferentes cenários
const testes = [
  { custo: 100, fator: 2.5, descricao: 'Fator 2.5 (formato antigo)' },
  { custo: 100, fator: 0.30, descricao: 'Margem 30% (formato novo)' },
  { custo: 100, fator: 0.40, descricao: 'Margem 40% (formato novo)' },
  { custo: 50, fator: 3.0, descricao: 'Fator 3.0 (formato antigo)' },
  { custo: 200, fator: 0.25, descricao: 'Margem 25% (formato novo)' },
  { custo: 150, fator: 1.5, descricao: 'Fator 1.5 (formato antigo)' }
];

console.log('📊 COMPARAÇÃO: LÓGICA ANTIGA vs NOVA\n');
console.log('| Custo | Fator | Margem | Preço Antigo | Preço Novo | Margem Real | Descrição |');
console.log('|-------|-------|--------|--------------|------------|-------------|-----------|');

testes.forEach((teste, index) => {
  const { custo, fator, descricao } = teste;
  
  // Lógica antiga (multiplicação)
  const precoAntigo = custo * fator;
  
  // Lógica nova (margem real)
  const margem = converterFatorParaMargem(fator);
  const precoNovo = calcularPrecoVenda(custo, margem);
  
  // Calcular margem real do preço novo
  const margemReal = calcularMargemReal(precoNovo, custo);
  
  console.log(`| R$ ${custo.toFixed(0).padStart(3)} | ${fator.toString().padStart(5)} | ${(margem * 100).toFixed(1).padStart(5)}% | R$ ${precoAntigo.toFixed(2).padStart(8)} | R$ ${precoNovo.toFixed(2).padStart(8)} | ${(margemReal * 100).toFixed(1).padStart(8)}% | ${descricao} |`);
});

console.log('\n🎯 VALIDAÇÃO DOS RESULTADOS:\n');

// Teste específico com exemplo do contexto
console.log('📋 EXEMPLO PRÁTICO:');
const custoExemplo = 100;
const margemDesejada = 0.30; // 30%

const precoVendaCalculado = calcularPrecoVenda(custoExemplo, margemDesejada);
const margemRealCalculada = calcularMargemReal(precoVendaCalculado, custoExemplo);

console.log(`Custo: R$ ${custoExemplo.toFixed(2)}`);
console.log(`Margem desejada: ${(margemDesejada * 100).toFixed(1)}%`);
console.log(`Preço de venda: R$ ${precoVendaCalculado.toFixed(2)}`);
console.log(`Margem real: ${(margemRealCalculada * 100).toFixed(1)}%`);
console.log(`✅ Margem real ${margemRealCalculada.toFixed(3) === margemDesejada.toFixed(3) ? 'CORRETA' : 'INCORRETA'}`);

console.log('\n🔍 FÓRMULAS UTILIZADAS:');
console.log('Nova fórmula: preço_venda = custo / (1 - margem)');
console.log('Conversão de fator: margem = (fator - 1) / fator (quando fator > 1)');
console.log('Validação: margem_real = (preço_venda - custo) / preço_venda');

console.log('\n✅ VANTAGENS DA NOVA LÓGICA:');
console.log('1. Margem real aplicada corretamente sobre o preço de venda');
console.log('2. Não há mais confusão entre markup e margem');
console.log('3. Resultados previsíveis e consistentes');
console.log('4. Validação automática de margens >= 100%');

console.log('\n🚀 A nova lógica está pronta para ser aplicada no sistema!');