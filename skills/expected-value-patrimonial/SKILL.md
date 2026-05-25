---
name: expected-value-patrimonial
description: Use esta skill para calcular o retorno esperado ajustado por probabilidade de decisões de alocação de capital, modelando cenários (otimista, base, pessimista), estimando probabilidades, quantificando payoffs e ajustando para aversão a risco familiar. Determina se uma decisão vale o risco, calcula a probabilidade mínima de sucesso para aprovação e compara o EV com o custo de oportunidade. Use quando a decisão for binária (aprovar/rejeitar/testar), quando o retorno for incerto e depender de cenários, quando precisar quantificar "quanto risco estou aceitando", ou quando o usuário mencionar "vale a pena?", "retorno esperado", "probabilidade de sucesso", "cenários", "risco-retorno" ou "breakeven".
---

# Expected Value Patrimonial

## Função

Calcular o valor esperado (EV) de decisões de alocação de capital sob incerteza, ponderando cenários por probabilidade e ajustando para aversão a risco, liquidez e horizonte familiar. Responde à pergunta central: **"Esta decisão vale o risco?"**

Esta skill é um módulo complementar da **capital-allocation-memo**. Use-a para fundamentar as seções "Retorno esperado", "Riscos principais" e "Critério de aprovação" do memo.

## Fórmula base

```
EV = Σ (probabilidade do cenário × valor do cenário)

EV = (p₁ × v₁) + (p₂ × v₂) + ... + (pₙ × vₙ)

onde: Σ probabilidades = 1.0
```

## Quando usar

Use esta skill quando:

- a decisão for binária ou com poucas opções (aprovar, pausar, testar, rejeitar);
- o retorno for incerto e depender de cenários com probabilidades diferentes;
- precisar calcular se o risco compensa o retorno;
- quiser definir a probabilidade mínima de sucesso para aprovar (breakeven probability);
- a decisão envolver valor alto e irreversibilidade;
- precisar justificar para o conselho familiar por que aceitar (ou não) determinado risco.

Não use quando:

- houver 3+ alternativas com trade-offs multicritério — use **decision-matrix-patrimonial**;
- a decisão não envolver incerteza material (ex: renovar contrato de aluguel);
- os critérios forem predominantemente não-financeiros (reputação, valores).

## Conceitos-chave para contexto patrimonial

### Aversão a risco familiar

O EV é uma média de longo prazo. Para decisões únicas e irreversíveis (típicas de família/holding), ajuste:

- **Risco-neutro**: EV puro — adequado para decisões repetíveis e de baixo valor relativo.
- **Risco-averso**: aplique desconto ao EV — adequado para decisões de alto valor, ilíquidas ou irreversíveis.
- **Regra prática**: se a perda máxima comprometer > 10% da reserva de liquidez, aplique desconto de aversão.

### Custo de oportunidade

Compare o EV da decisão com:

- Retorno do benchmark definido no IPS (ex: CDI + 2%, IPCA + 6%);
- Retorno de manter liquidez (custo de não fazer nada);
- Melhor alternativa disponível (second-best option).

### Breakeven probability

A probabilidade mínima de sucesso para que o EV seja positivo:

```
p* = |Perda no fracasso| / (Ganho no sucesso + |Perda no fracasso|)
```

Exemplo: investimento com ganho potencial de R$ 500k e perda potencial de R$ 200k.
p* = 200k / (500k + 200k) = 28,6%

Se você acredita que a chance de sucesso é > 28,6%, o EV é positivo.

### Valor presente líquido (VPL)

Para decisões com horizonte > 12 meses, desconte fluxos futuros:

```
VPL = Σ (FC_t / (1 + r)^t)
```

Use a taxa de desconto do IPS ou o custo de capital da holding.

## Processo

### Passo 1: Definir a decisão e alternativas

Identifique:

1. Qual é a decisão? (ex: "Aportar R$ 1M na expansão da empresa operacional")
2. Quais são as alternativas mutuamente exclusivas? (aprovar integral, aprovar parcial, testar com piloto, rejeitar)
3. Qual é o horizonte da decisão?
4. Qual é o benchmark de comparação?

### Passo 2: Identificar cenários

Para cada alternativa, modele 3-5 cenários:

| Cenário | Descrição | O que precisa ser verdade |
|---------|-----------|--------------------------|
| Otimista | Melhor resultado razoável | [premissas] |
| Base | Resultado mais provável | [premissas] |
| Pessimista | Pior resultado razoável | [premissas] |
| Catastrófico (opcional) | Perda total / evento de cauda | [premissas] |

Regras:

- Cenários devem ser mutuamente exclusivos e coletivamente exaustivos.
- Inclua sempre um cenário de perda (não ignore o downside).
- Se houver risco de cauda (baixa probabilidade, alto impacto), modele separadamente.

### Passo 3: Estimar probabilidades

Atribua probabilidade a cada cenário (soma = 100%).

Fontes de estimativa (em ordem de preferência):

1. **Dados históricos**: taxa de sucesso de investimentos similares.
2. **Base rates**: "qual % de empresas neste estágio atingem esse retorno?"
3. **Julgamento calibrado**: estimativa do decisor, verificada com perguntas de calibração.
4. **Referência de mercado**: múltiplos de saída, taxas de default, etc.

Regras de calibração:

- Se você diz "70% de chance", isso deveria acontecer 7 em 10 vezes.
- Evite probabilidades redondas demais (50/50 geralmente indica "não sei").
- Use faixas quando a incerteza for alta (ex: "entre 30% e 50%").
- Documente a fonte de cada estimativa.

### Passo 4: Quantificar payoffs

Para cada cenário, estime o valor financeiro (ganho ou perda):

- Use valores em reais (R$) quando possível.
- Inclua custos diretos, custos de oportunidade e custos indiretos.
- Para horizonte > 12 meses, traga a valor presente.
- Separe retorno financeiro de retorno estratégico (se relevante).

Tipos de payoff:

- **Financeiro direto**: lucro, dividendos, valorização, geração de caixa.
- **Financeiro indireto**: economia de custos, redução de risco, proteção fiscal.
- **Estratégico**: posicionamento, aprendizado, opcionalidade, reputação (quantifique se possível).

### Passo 5: Calcular Expected Value

Para cada alternativa:

```
EV = (p_otimista × v_otimista) + (p_base × v_base) + (p_pessimista × v_pessimista)
```

Calcule também:

- **Variância**: Var = Σ (pᵢ × (vᵢ - EV)²) — mede dispersão do resultado.
- **Desvio padrão**: σ = √Var — em reais, quanto o resultado pode variar.
- **Coeficiente de variação**: CV = σ / EV — risco por unidade de retorno (menor = melhor).
- **Breakeven probability**: p* onde EV = 0.

### Passo 6: Interpretar e ajustar

#### Regras de decisão

| Situação | Regra |
|----------|-------|
| EV positivo e CV < 1.0 | Forte candidata à aprovação |
| EV positivo mas CV > 1.5 | Considerar testar (piloto, tranche) |
| EV positivo mas perda máxima > 10% da reserva | Aplicar desconto de aversão ou reduzir exposição |
| EV negativo | Rejeitar ou reformular |
| EV marginalmente positivo (< benchmark) | Pausar — custo de oportunidade não compensa |

#### Ajustes para contexto familiar

- **Iliquidez**: desconte 15-30% do EV para investimentos com lock-up > 24 meses.
- **Concentração**: desconte 10-20% se a decisão aumentar concentração em um único ativo/setor > 30% do patrimônio.
- **Irreversibilidade**: se não há saída razoável, exija EV > 2× o benchmark.
- **Impacto reputacional**: se o cenário pessimista inclui dano reputacional, pondere como custo adicional.

### Passo 7: Análise de sensibilidade

Responda:

1. Quanto a probabilidade do cenário otimista precisa mudar para o EV ficar negativo?
2. Qual variável tem mais impacto no EV? (geralmente: probabilidade de sucesso ou magnitude da perda)
3. Se o cenário pessimista for 20% pior do que estimado, o EV ainda é positivo?
4. O EV supera o benchmark em todos os cenários razoáveis de probabilidade?

## Saída padrão

Produza o documento nesta estrutura:

```markdown
# Expected Value — [Título da Decisão]

## Decisão em análise
[Uma frase clara]

## Alternativas
1. [Alternativa A]
2. [Alternativa B] (se aplicável)

## Cenários e probabilidades

### Alternativa A

| Cenário | Probabilidade | Payoff (R$) | Fonte da estimativa |
|---------|---------------|-------------|---------------------|
| Otimista | X% | +R$ ... | [fonte] |
| Base | Y% | +R$ ... | [fonte] |
| Pessimista | Z% | -R$ ... | [fonte] |

## Cálculo do Expected Value

EV = (X% × R$ ...) + (Y% × R$ ...) + (Z% × R$ ...) = **R$ ...**

## Métricas de risco

| Métrica | Valor | Interpretação |
|---------|-------|---------------|
| EV | R$ ... | [positivo/negativo] |
| Desvio padrão | R$ ... | [dispersão] |
| CV (risco/retorno) | X.XX | [< 1.0 = bom] |
| Breakeven probability | X% | [mínimo para EV > 0] |
| Perda máxima | R$ ... | [% da reserva] |

## Comparação com benchmark

| Métrica | Decisão | Benchmark (IPS) | Delta |
|---------|---------|-----------------|-------|
| Retorno esperado | X% a.a. | Y% a.a. | +/-Z% |

## Ajustes patrimoniais

- Desconto de iliquidez: [sim/não, quanto]
- Desconto de concentração: [sim/não, quanto]
- EV ajustado: R$ ...

## Análise de sensibilidade
[Respostas às 4 perguntas]

## Recomendação

**[Aprovar / Pausar / Testar / Rejeitar]**

Justificativa: [uma frase decisiva]

Critério de aprovação: [condição objetiva, ex: "aprovar se p(sucesso) > 40%"]

Condição de revisão: [quando reavaliar]
```

## Integração com Capital Allocation Memo

Quando acionada a partir do memo principal:

1. Alimente a seção 4 (Retorno esperado) com o EV calculado.
2. Alimente a seção 5 (Riscos principais) com a análise de cenários e variância.
3. Alimente a seção 9 (Critério de aprovação) com o breakeven probability.
4. Alimente a seção 10 (Recomendação) com a regra de decisão aplicada.

## Gatilhos de uso

Acione esta skill automaticamente quando:

- o valor envolvido exceder 5% do caixa líquido familiar;
- o retorno esperado depender de premissas não verificadas;
- houver cenário de perda > 10% da reserva;
- a decisão for irreversível ou com lock-up > 24 meses;
- o memo principal indicar "testar" como recomendação preliminar.

## Armadilhas a evitar

- **Ignorar aversão a risco**: EV de R$ 100k com 50/50 ≠ R$ 50k certos para família.
- **Ancorar no melhor cenário**: "pode dar R$ 1M!" — mas com 5% de chance.
- **Falsa precisão**: "probabilidade = 67,3%" quando é um chute. Use faixas.
- **Custo afundado**: custos passados não entram no EV. Só custos e benefícios futuros.
- **Ignorar cauda**: 0,1% de chance de perder R$ 10M não é zero. Modele.
- **Análise estática**: na realidade, você pode parar, pivotar ou esperar mais informação.

## Estilo

Escreva como um memo executivo para conselho familiar. Números claros, premissas explícitas, incerteza declarada. O objetivo não é vender a decisão — é quantificar se o risco compensa.
