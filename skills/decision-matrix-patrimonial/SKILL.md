---
name: decision-matrix-patrimonial
description: Use esta skill para comparar múltiplas alternativas de alocação de capital entre si, usando critérios ponderados alinhados ao IPS, 3L (Liquidez, Longevidade, Legado), governança familiar e risco-retorno. Produz um ranking transparente e defensável para conselho familiar ou comitê de investimentos. Use quando houver 3 ou mais alternativas competindo pelo mesmo capital, quando precisar justificar a escolha de uma opção sobre outra, ou quando o usuário mencionar "comparar alternativas", "qual é a melhor opção", "priorizar investimentos" ou "trade-offs entre oportunidades".
---

# Decision Matrix Patrimonial

## Função

Comparar alternativas de alocação de capital de forma transparente, ponderada e defensável. Transforma decisões subjetivas em análises estruturadas com critérios explícitos, pesos justificados e sensibilidade testada.

Esta skill é um módulo complementar da **capital-allocation-memo**. Use-a quando a seção "Alternativas" do memo revelar 3 ou mais opções competindo pelo mesmo capital.

## Quando usar

Use esta skill quando:

- houver 3 ou mais alternativas reais competindo pelo mesmo capital;
- a decisão envolver trade-offs entre dimensões diferentes (liquidez vs. retorno vs. reputação);
- o conselho familiar ou comitê precisar de transparência sobre "por que X e não Y";
- for necessário priorizar uma fila de oportunidades com orçamento limitado;
- o Score opcional do Capital Allocation Memo não for suficiente para diferenciar opções.

Não use quando:

- a decisão for binária (aprovar/rejeitar) — use **expected-value-patrimonial**;
- houver um único critério dominante (ex: "a mais barata vence");
- a incerteza sobre resultados for alta — use **expected-value-patrimonial** primeiro.

## Critérios padrão para decisões patrimoniais

Os critérios abaixo são o ponto de partida. Adapte pesos ao IPS da família.

### Critérios financeiros (peso típico: 25-40%)

- Retorno esperado (TIR, payback, geração de caixa)
- Custo de oportunidade vs. benchmark
- Valor envolvido como % do patrimônio

### Critérios de liquidez (peso típico: 15-25%)

- Prazo de resgate ou saída
- Impacto na reserva mínima
- Dependência de dividendos futuros
- Flexibilidade para chamadas de capital

### Critérios de risco (peso típico: 15-25%)

- Risco operacional
- Risco de concentração
- Risco de governança
- Reversibilidade da decisão

### Critérios de alinhamento estratégico (peso típico: 15-25%)

- Alinhamento ao IPS
- Classificação 3L (Liquidez, Longevidade ou Legado)
- Alinhamento com valores familiares
- Contribuição para perpetuidade patrimonial

### Critérios de governança e reputação (peso típico: 10-20%)

- Impacto reputacional
- Risco de conflito societário
- Complexidade de governança
- Exposição pública

## Processo

### Passo 1: Enquadrar a decisão e listar alternativas

Colete:

1. Qual é a decisão? (ex: "Alocar R$ 2M disponíveis no caixa da holding")
2. Quais são as alternativas nomeadas? (mínimo 3, incluindo "manter liquidez")
3. Há dealbreakers? (ex: "não aceito iliquidez > 36 meses")
4. Quem decide? (conselho familiar, sócios, gestor)

Sempre inclua "manter liquidez" ou "status quo" como alternativa de referência.

### Passo 2: Definir critérios e pesos

Selecione 5-8 critérios dos grupos acima. Atribua pesos que somem 100%.

Métodos de ponderação:

- **Alocação direta**: cada decisor atribui % totalizando 100%.
- **Comparação par a par**: compare cada par de critérios ("liquidez é mais importante que retorno?").
- **Média de stakeholders**: cada membro do conselho pondera independentemente, depois média.

Se houver divergência > 15% entre stakeholders em algum peso, registre e discuta antes de prosseguir.

### Passo 3: Pontuar cada alternativa

Para cada alternativa, atribua nota de 1 a 10 em cada critério:

- 1-3: fraco, não atende ou atende mal
- 4-6: moderado, atende parcialmente
- 7-8: bom, atende bem
- 9-10: excelente, destaque positivo

Use dados objetivos quando disponíveis (TIR projetada, prazo de resgate, % do caixa). Documente premissas quando a nota for estimativa.

### Passo 4: Calcular scores ponderados

Para cada alternativa:

Score = Σ (nota do critério × peso do critério)

Ranking: ordene do maior para o menor score.

### Passo 5: Análise de sensibilidade

Verifique:

1. **Empates**: alternativas com scores dentro de 5% uma da outra → decisão frágil, colete mais dados.
2. **Critério dominante**: um critério sozinho determina o resultado → o peso está correto?
3. **Inversão de peso**: trocar os pesos dos dois critérios mais importantes muda o vencedor? → decisão sensível.
4. **Inversão de nota**: mudar uma nota em ±1 ponto muda o vencedor? → dado crítico, valide.

### Passo 6: Recomendação

Produza a recomendação com:

- Alternativa vencedora e score
- Principal trade-off aceito (ex: "aceita menor liquidez em troca de maior retorno")
- Condições para revisão (ex: "reavaliar se TIR realizada < 12% em 12 meses")
- Alternativa de backup caso a primeira falhe

## Saída padrão

Produza o documento nesta estrutura:

```markdown
# Decision Matrix — [Título da Decisão]

## Contexto
[Uma frase sobre a decisão e o capital disponível]

## Alternativas
1. [Nome] — descrição em uma frase
2. [Nome] — descrição em uma frase
3. [Nome] — descrição em uma frase

## Critérios e pesos

| Critério | Peso | Justificativa |
|----------|------|---------------|
| ... | ...% | ... |

## Matriz de decisão

| Alternativa | Critério 1 (peso%) | Critério 2 (peso%) | ... | Score Total |
|-------------|---------------------|---------------------|-----|-------------|
| Opção A | nota (ponderado) | nota (ponderado) | ... | X.XX |
| Opção B | nota (ponderado) | nota (ponderado) | ... | X.XX |
| Opção C | nota (ponderado) | nota (ponderado) | ... | X.XX |

## Análise de sensibilidade
[Resultado dos 4 testes]

## Recomendação
[Alternativa vencedora + trade-off aceito + condição de revisão]
```

## Integração com Capital Allocation Memo

Quando acionada a partir do memo principal:

1. Use as alternativas já listadas na seção 8 do memo.
2. Importe o Score opcional (seção de score) como validação cruzada.
3. Se o vencedor da matrix divergir do score opcional, explicite a razão (geralmente diferença de pesos).
4. Retorne a recomendação para a seção 10 do memo.

## Estilo

Escreva como um relatório de comitê de investimentos familiar. Linguagem clara, sóbria, sem jargão desnecessário. O objetivo é tornar a escolha transparente e comparável, não vender uma opção.
