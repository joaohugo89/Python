# Análise de Cancelamento de Clientes (Churn)

Projeto da **Jornada Python da Hashtag Treinamentos**.

## Case

Uma empresa com mais de 800 mil clientes percebeu que a maioria da sua base já cancelou o serviço. O objetivo deste projeto é analisar os dados desses clientes para entender os principais motivos de cancelamento e propor ações para reduzir esse número.

## O que o notebook faz

1. Importa a base `cancelamentos.csv` (50 mil registros) e remove colunas/linhas que não ajudam na análise (identificador do cliente, linhas com valores vazios).
2. Faz uma análise descritiva da taxa de cancelamento.
3. Gera um histograma de cada variável da base, comparado com o cancelamento, para identificar padrões.
4. Simula o impacto de resolver os principais problemas encontrados, filtrando a base por eles.

## Principais insights encontrados

- Clientes com **contrato mensal** cancelam muito mais do que clientes com contrato trimestral ou anual.
- Clientes que ligam **4 vezes ou mais** para o call center praticamente sempre cancelam.
- Clientes com **mais de 20 dias de atraso** no pagamento cancelam em quase 100% dos casos.

## Recomendações de negócio

1. Incentivar contratos mais longos (trimestral/anual) em vez de mensal.
2. Criar um alerta para o time de atendimento a partir da 2ª/3ª ligação do cliente ao call center.
3. Agir preventivamente com clientes inadimplentes antes que o atraso ultrapasse ~20 dias.

## Tecnologias

- Python
- pandas
- Plotly (gráficos interativos)
- Jupyter Notebook

## Como rodar

```bash
pip install pandas plotly notebook
jupyter notebook analise_cancelamentos.ipynb
```

O arquivo `cancelamentos.csv` precisa estar na mesma pasta do notebook.