# Modelo de Machine Learning para Score de Crédito

Projeto da **Jornada Python da Hashtag Treinamentos**.

## Case

Um banco precisa classificar automaticamente o score de crédito dos seus clientes em três categorias: **Ruim**, **OK** ou **Bom**, a partir de informações cadastrais e financeiras (idade, profissão, salário, dívidas, histórico de pagamento, etc.).

## O que o notebook faz

1. Importa e explora a base `clientes.csv` (100 mil registros, 25 colunas).
2. Faz uma análise exploratória (EDA) com gráficos de como cada variável se relaciona com o score de crédito.
3. Transforma as colunas de texto (`profissao`, `mix_credito`, `comportamento_pagamento`) em números com `LabelEncoder`.
4. Separa os dados em treino e teste.
5. Treina 3 modelos e compara a acurácia de cada um:
   - **Dummy** (linha de base, só chuta a classe mais frequente)
   - **Random Forest**
   - **KNN**
6. Avalia o melhor modelo com relatório de classificação e matriz de confusão.
7. Mostra a importância de cada variável na decisão do modelo.
8. Usa o modelo escolhido para prever o score de `novos_clientes.csv`.

## Tecnologias

- Python
- pandas
- scikit-learn (`RandomForestClassifier`, `KNeighborsClassifier`, `DummyClassifier`, `LabelEncoder`)
- Plotly (gráficos)
- Jupyter Notebook

## Como rodar

```bash
pip install pandas scikit-learn plotly notebook
jupyter notebook score_credito.ipynb
```

Os arquivos `clientes.csv` e `novos_clientes.csv` precisam estar na mesma pasta do notebook (já estão neste repositório).