# Automação de Cadastro de Produtos (RPA)

Projeto da **Jornada Python da Hashtag Treinamentos** — aula "Automação de tarefas e bots".

## Case

Imagine ter uma lista de centenas de produtos que precisam ser cadastrados manualmente em um sistema web, campo por campo. Esse projeto automatiza esse processo inteiro usando Python para controlar o mouse e o teclado como se fosse um humano.

## O que o script faz

1. Abre o navegador (Chrome) e acessa o sistema de cadastro da empresa.
2. Faz login automaticamente.
3. Lê a lista de produtos do arquivo `produtos.csv` com pandas (código, marca, tipo, categoria, preço unitário, custo e observação).
4. Para cada linha da planilha, preenche todos os campos do formulário e envia o cadastro.
5. Repete o processo até cadastrar todos os produtos da base.

## Tecnologias

- Python
- PyAutoGUI (controle de mouse e teclado)
- pandas (leitura da planilha de produtos)

## Como rodar

```bash
pip install pyautogui pandas
python gabarito.py
```

## Atenção

- O script depende de **coordenadas fixas de tela** (x, y) para clicar nos campos certos. Elas foram calibradas para a resolução de tela e o layout de janela usados na aula — se a sua tela for diferente, os cliques provavelmente vão cair no lugar errado e você vai precisar recalibrar as coordenadas.
- O arquivo `produtos.csv` precisa estar na mesma pasta do script.
- Evite mexer no mouse/teclado enquanto o script está rodando, já que ele está controlando a tela de verdade.