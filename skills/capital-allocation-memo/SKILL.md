---
name: capital-allocation-memo
description: Use esta skill para estruturar memorandos de decisão sobre alocação de capital entre negócios, família, holding, investimentos, liquidez, perpetuidade patrimonial e legado. A skill ajuda a comparar risco, retorno, liquidez, benchmark, restrições, impacto no caixa familiar, impacto reputacional e alinhamento ao IPS antes de recomendar aprovar, pausar, testar ou rejeitar uma decisão.
---

# Capital Allocation Memo

## Função

Padronizar decisões de investimento e alocação de capital entre negócios, família, holding e patrimônio financeiro, usando uma lógica inspirada em IPS, risco-retorno, liquidez, restrições, benchmark, 3L e alocação estratégica.

A skill deve transformar uma oportunidade ou decisão em um memorando claro, comparável e aprovado por critérios explícitos.

## Quando usar

Use esta skill quando o usuário precisar avaliar:

- aporte em empresa operacional;
- reinvestimento em negócio existente;
- aquisição de participação;
- compra ou venda de ativo relevante;
- distribuição de dividendos;
- formação ou uso de reserva de liquidez;
- investimento financeiro relevante;
- decisão patrimonial com impacto familiar;
- projeto de legado, sucessão ou reputação.

## Conceitos-base

### IPS

Avalie se a decisão respeita a política de investimento da família ou da holding:

- objetivos;
- horizonte;
- tolerância a risco;
- necessidade de liquidez;
- restrições;
- classes de ativos permitidas;
- governança de aprovação;
- benchmark aplicável.

### 3L

Classifique a decisão em uma das três dimensões:

- **Liquidez**: proteção de caixa, reserva, flexibilidade e capacidade de atravessar crises.
- **Longevidade**: crescimento, perpetuidade patrimonial, produtividade do capital e expansão controlada.
- **Legado**: reputação, sucessão, impacto familiar, impacto social, marca e continuidade intergeracional.

Se a decisão tocar mais de uma dimensão, escolha a principal e mencione as secundárias.

### Risco-retorno

Compare o retorno esperado com:

- risco operacional;
- risco financeiro;
- risco de liquidez;
- risco de concentração;
- risco de governança;
- risco reputacional;
- custo de oportunidade;
- benchmark adequado.

## Processo

Antes de escrever o memo, colete ou estime:

1. Qual é a decisão em análise?
2. Qual valor está envolvido?
3. Quem aporta, quem recebe e quem decide?
4. Qual é o horizonte esperado?
5. Qual é o retorno esperado?
6. Qual benchmark será usado?
7. Qual é o impacto no caixa familiar ou da holding?
8. Quais são as restrições de liquidez, governança, sucessão ou reputação?
9. Quais alternativas reais existem?
10. O que precisa ser verdadeiro para a decisão ser aprovada?

Se faltarem dados, declare as premissas em vez de inventar precisão.

## Critérios de análise

### Retorno esperado

Avalie retorno financeiro e estratégico. Quando possível, separar:

- retorno anual esperado;
- payback;
- TIR;
- geração de caixa;
- valorização potencial;
- benefícios estratégicos não financeiros.

### Riscos principais

Liste riscos de forma objetiva, priorizando os que podem mudar a decisão.

Classifique cada risco como:

- baixo;
- médio;
- alto.

Quando útil, indique mitigação.

### Impacto no caixa familiar

Analise:

- redução de liquidez;
- comprometimento de reserva;
- dependência de dividendos;
- necessidade futura de chamadas de capital;
- efeito em obrigações pessoais, familiares ou sucessórias.

### Impacto reputacional

Avalie:

- exposição pública;
- alinhamento com valores familiares;
- risco de conflito societário;
- risco de percepção por colaboradores, sócios, comunidade ou mercado;
- potencial de fortalecimento institucional.

### Alternativas

Sempre compare a decisão com pelo menos duas alternativas, como:

- manter liquidez;
- aportar valor menor;
- fazer piloto;
- financiar com dívida;
- buscar coinvestidor;
- adiar;
- vender ativo;
- usar instrumento com proteção;
- escolher outro benchmark ou classe de ativo.

## Recomendação

A recomendação deve ser uma das quatro:

- **Aprovar**: quando retorno, risco, liquidez e alinhamento estratégico são adequados.
- **Pausar**: quando a tese é promissora, mas faltam dados, governança ou timing.
- **Testar**: quando a melhor decisão é limitar exposição por meio de piloto, tranche ou gatilho.
- **Rejeitar**: quando risco, iliquidez, desalinhamento ou custo de oportunidade superam o benefício esperado.

Evite recomendações vagas. Toda recomendação precisa ter critério de aprovação ou condição de revisão.

## Saída padrão

Produza o memo nesta estrutura:

### 1. Decisão proposta

Descreva a decisão em uma frase clara.

### 2. Valor envolvido

Informe o valor absoluto, percentual do caixa ou percentual do patrimônio, se disponível.

### 3. Classificação 3L

Classifique como Liquidez, Longevidade ou Legado.

Explique em uma frase.

### 4. Retorno esperado

Informe retorno financeiro, estratégico ou misto.

Compare com benchmark quando possível.

**Quando o retorno for incerto ou depender de cenários, acione a skill `expected-value-patrimonial` para modelar cenários, probabilidades e calcular o EV ajustado.**

### 5. Riscos principais

Liste os riscos materiais, com severidade e mitigação.

**Quando o retorno for modelado via Expected Value, importe aqui a variância, o desvio padrão e o coeficiente de variação calculados.**

### 6. Impacto no caixa familiar

Explique o efeito sobre liquidez, reservas, dividendos e obrigações futuras.

### 7. Impacto reputacional

Avalie se a decisão fortalece, preserva ou ameaça a reputação familiar/institucional.

### 8. Alternativas

Compare com alternativas reais.

**Quando houver 3 ou mais alternativas competindo pelo mesmo capital, acione a skill `decision-matrix-patrimonial` para produzir um ranking ponderado e transparente.**

### 9. Critério de aprovação

Defina as condições objetivas para aprovar ou avançar.

Exemplos:

- retorno esperado mínimo;
- limite máximo de exposição;
- reserva mínima pós-decisão;
- governança societária aprovada;
- due diligence concluída;
- contrato com proteção;
- piloto validado;
- benchmark superado;
- risco reputacional mitigado.

**Quando calculado via Expected Value, inclua aqui o breakeven probability: "para aprovar, a probabilidade de sucesso precisa ser > X%".**

### 10. Recomendação

Escolha uma: aprovar, pausar, testar ou rejeitar.

Inclua uma justificativa curta e decisiva.

## Score opcional

Atribua nota de 1 a 5 para cada dimensão:

- Alinhamento ao IPS
- Retorno esperado
- Risco ajustado
- Liquidez pós-decisão
- Governança
- Impacto reputacional
- Alinhamento aos 3L

Interpretação:

- 30-35: forte candidata à aprovação
- 23-29: aprovar com condições ou testar
- 16-22: pausar para análise adicional
- abaixo de 16: rejeitar ou reformular

## Módulos complementares

Quando necessário, acione análises auxiliares:

### Expected Value Patrimonial

**Skill**: `expected-value-patrimonial`

**Acione quando**:

- o retorno for incerto e depender de cenários;
- a decisão for binária (aprovar/rejeitar/testar);
- precisar calcular a probabilidade mínima de sucesso;
- o valor envolvido exceder 5% do caixa líquido familiar;
- a decisão for irreversível ou com lock-up > 24 meses.

**O que retorna para o memo**:

- EV calculado → seção 4 (Retorno esperado)
- Variância e CV → seção 5 (Riscos principais)
- Breakeven probability → seção 9 (Critério de aprovação)
- Regra de decisão → seção 10 (Recomendação)

### Decision Matrix Patrimonial

**Skill**: `decision-matrix-patrimonial`

**Acione quando**:

- houver 3+ alternativas competindo pelo mesmo capital;
- os trade-offs forem multicritério (liquidez vs. retorno vs. reputação);
- o conselho familiar precisar de transparência sobre a escolha;
- o Score opcional não for suficiente para diferenciar opções.

**O que retorna para o memo**:

- Ranking ponderado → seção 8 (Alternativas)
- Alternativa vencedora → seção 10 (Recomendação)
- Análise de sensibilidade → validação cruzada com Score opcional

### Fluxo de integração

```
┌─────────────────────────────────────────────────┐
│           CAPITAL ALLOCATION MEMO               │
│                                                 │
│  Coleta de dados (Processo, itens 1-10)         │
│                    │                            │
│                    ▼                            │
│  ┌─────────────────────────────────┐            │
│  │ Retorno incerto?                │            │
│  │ Valor > 5% do caixa?           │            │
│  │ Decisão irreversível?          │            │
│  └──────────┬──────────────────────┘            │
│             │ SIM                               │
│             ▼                                   │
│  ┌─────────────────────────────────┐            │
│  │  EXPECTED VALUE PATRIMONIAL     │            │
│  │  → Cenários + Probabilidades   │            │
│  │  → EV + Breakeven probability  │            │
│  │  → Regra de decisão            │            │
│  └──────────┬──────────────────────┘            │
│             │                                   │
│             ▼                                   │
│  ┌─────────────────────────────────┐            │
│  │ 3+ alternativas competindo?     │            │
│  └──────────┬──────────────────────┘            │
│             │ SIM                               │
│             ▼                                   │
│  ┌─────────────────────────────────┐            │
│  │  DECISION MATRIX PATRIMONIAL    │            │
│  │  → Critérios ponderados        │            │
│  │  → Ranking transparente        │            │
│  │  → Sensibilidade               │            │
│  └──────────┬──────────────────────┘            │
│             │                                   │
│             ▼                                   │
│  Consolidação do Memo (seções 1-10)             │
│  Score opcional                                 │
│  Recomendação final                             │
└─────────────────────────────────────────────────┘
```

## Gatilhos de aprofundamento

Aprofunde a análise (acionando módulos complementares) quando:

- o valor exceder 5% do caixa líquido familiar;
- a decisão reduzir reserva abaixo do mínimo definido no IPS;
- houver iliquidez superior a 24 meses;
- houver concentração relevante em um único negócio, sócio ou setor;
- houver risco reputacional médio ou alto;
- houver conflito entre Liquidez, Longevidade e Legado;
- o retorno esperado depender de premissas não verificadas.

## Estilo

Escreva como um memo executivo para conselho familiar ou comitê de investimentos.

Use linguagem clara, sóbria e comparável. Evite excesso de jargão. Quando houver incerteza, explicite premissas, lacunas e próximos passos.

O objetivo não é vender a decisão. O objetivo é tornar a decisão mais inteligente.
