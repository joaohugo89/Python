# Chatbot com Inteligência Artificial (Web)

Projeto da **Jornada Python da Hashtag Treinamentos**, evoluído além do escopo original da aula: começou como um chatbot simples e foi transformado em uma aplicação web completa, sem usar Streamlit.

## O que a aplicação faz

- Backend em **Flask** que conversa com uma API de LLM compatível com o SDK da OpenAI.
- Frontend em HTML/CSS/JS puro, com visual inspirado em terminal Linux (estilo GNOME Terminal).
- Suporte a **múltiplas janelas de conversa simultâneas** (como abas de terminal), cada uma com sua própria memória/histórico independente.
- Tratamento de erros amigável (ex: mensagem clara se a chave de API estiver sem crédito ou for inválida, em vez de quebrar com erro 500).

## Estrutura

```
Chat de IA/
├── app.py                 # backend Flask
├── templates/index.html   # página do chat
└── static/
    ├── style.css           # tema visual (terminal Linux)
    └── script.js           # lógica das abas e do chat no navegador
```

## Tecnologias

- Python, Flask
- SDK da OpenAI (compatível também com a API da [Groq](https://console.groq.com), usada aqui por ter camada gratuita sem cartão de crédito)
- python-dotenv (variáveis de ambiente)
- HTML, CSS, JavaScript (vanilla, sem frameworks)

## Como rodar

1. Instale as dependências:
   ```bash
   pip install flask openai python-dotenv
   ```
2. Crie um arquivo `.env` nesta pasta com sua chave de API:
   ```
   GROQ_API_KEY=sua_key_aqui
   ```
3. Rode o servidor:
   ```bash
   python app.py
   ```
4. Abra `http://127.0.0.1:5000` no navegador.

## Atalhos

- **Ctrl+Shift+T**: abre uma nova janela/conversa (mesmo atalho usado em terminais Linux).
- Cada aba pode ser fechada individualmente; fechando a última, uma nova é criada automaticamente.

## Observação

O histórico das conversas fica em memória no servidor (não em banco de dados) — reiniciar o `app.py` limpa todas as conversas. É suficiente para fins de estudo, mas para uso em produção o ideal seria persistir em um banco (SQLite, Redis, etc.).