# titulo
# input do chat (via navegador)
# a cada mensagem enviada:
    # mostrar a mensagem que o usuario enviou no chat
    # enviar essa mensagem para a IA responder
    # aparece na tela a resposta da IA
# agora com suporte a várias janelas (abas) de conversa ao mesmo tempo

# versão web sem streamlit - Flask (backend) + HTML/CSS/JS (frontend)

import os
import uuid
from dotenv import load_dotenv
from flask import Flask, render_template, request, jsonify, session
from openai import OpenAI

# carrega as variáveis do arquivo .env (que fica na mesma pasta deste app.py)
load_dotenv()

app = Flask(__name__)
# chave para criptografar o cookie de sessão do Flask (não é a key da OpenAI)
app.secret_key = os.environ.get("FLASK_SECRET_KEY", "troque-esta-chave-em-producao")

# a key NUNCA deve ficar escrita direto no código.
# crie um arquivo chamado ".env" nesta mesma pasta com o conteúdo:
#   OPENAI_API_KEY=sua_key_aqui
modelo = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))

# guarda as conversas em memória no servidor, separadas por sessão de navegador.
# estrutura: { sessao_id: { conversa_id: [mensagens] } }
# obs: por ser em memória, o histórico se perde se o servidor reiniciar.
# para produção, o ideal seria trocar por um banco de dados (ex: redis, sqlite).
BASE_CONVERSAS = {}


def conversas_da_sessao():
    """Recupera (ou cria) o dicionário de conversas do navegador atual."""
    if "sessao_id" not in session:
        session["sessao_id"] = str(uuid.uuid4())

    sessao_id = session["sessao_id"]

    if sessao_id not in BASE_CONVERSAS:
        BASE_CONVERSAS[sessao_id] = {}

    return BASE_CONVERSAS[sessao_id]


@app.route("/")
def index():
    conversas = conversas_da_sessao()

    # primeira visita: já abre uma janela de conversa
    if not conversas:
        conversa_id = str(uuid.uuid4())
        conversas[conversa_id] = []

    return render_template("index.html", conversas=conversas)


@app.route("/nova", methods=["POST"])
def nova():
    conversas = conversas_da_sessao()
    conversa_id = str(uuid.uuid4())
    conversas[conversa_id] = []
    return jsonify({"conversa_id": conversa_id})


@app.route("/chat", methods=["POST"])
def chat():
    dados = request.get_json()
    conversa_id = dados.get("conversa_id")
    mensagem_usuario = dados.get("mensagem", "").strip()

    if not mensagem_usuario:
        return jsonify({"erro": "Mensagem vazia"}), 400

    conversas = conversas_da_sessao()
    if conversa_id not in conversas:
        conversas[conversa_id] = []

    # user -> ser humano
    # cada janela tem sua própria lista de mensagens (memória independente)
    lista_mensagens = conversas[conversa_id]
    lista_mensagens.append({"role": "user", "content": mensagem_usuario})

    # resposta da IA
    resposta_modelo = modelo.chat.completions.create(
        messages=lista_mensagens,
        model="gpt-4o"
    )

    resposta_ia = resposta_modelo.choices[0].message.content

    # assistant -> inteligencia artificial
    lista_mensagens.append({"role": "assistant", "content": resposta_ia})

    return jsonify({"resposta": resposta_ia})


@app.route("/fechar", methods=["POST"])
def fechar():
    dados = request.get_json()
    conversa_id = dados.get("conversa_id")
    conversas = conversas_da_sessao()
    conversas.pop(conversa_id, None)
    return jsonify({"ok": True})


@app.route("/limpar", methods=["POST"])
def limpar():
    dados = request.get_json()
    conversa_id = dados.get("conversa_id")
    conversas = conversas_da_sessao()
    if conversa_id in conversas:
        conversas[conversa_id] = []
    return jsonify({"ok": True})


if __name__ == "__main__":
    app.run(debug=True)