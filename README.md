# Hub-de-Projetos-Pernambucanos

“  Recife é um polo de excelência em ensino e pesquisa, abrigando universidades, institutos federais e centros de inovação de renome (UFPE, UPE, IFPE, CESAR School, etc.). Anualmente, milhares de pesquisas, teses, dissertações e projetos inovadores são desenvolvidos, muitos com enorme potencial de aplicação prática. 
No entanto, esse conhecimento permanece, em grande parte, restrito ao ambiente acadêmico. Gestores públicos e empresários locais não possuem um canal centralizado e de fácil acesso para descobrir o que está sendo produzido. Essa falha de comunicação representa uma imensa perda de oportunidade: a cidade busca soluções para problemas que a academia pode já estar resolvendo, e o mercado demanda inovações que poderiam nascer dessas pesquisas.

Este desafio visa solucionar a desconexão entre o conhecimento gerado nas universidades e a demanda por inovação no governo e no mercado. A proposta é criar o "Hub de Inovação e Pesquisa de Recife", um dashboard online e interativo que centraliza e categoriza os projetos acadêmicos e pesquisas da cidade. Com filtros inteligentes e contatos diretos, a plataforma permitirá que empresas e gestores públicos encontrem soluções, talentos e oportunidades de parceria, transformando o conhecimento acadêmico em desenvolvimento econômico e social.  “

  Nós, integrantes da Capi+, decidimos assumir esse desafio por acreditar que esta problemática atualmente está precisando de mais visibilidade. Existem diversos projetos inovadores por todo Pernambuco, como por exemplo o EcoTuba — uma pesquisa que desenvolve sistemas de monitoramento de tubarões no estado, facilitando a identificação de suas localizações. Por conta dessa falta de visibilidade, consequentemente acaba sendo difícil os projetos serem desenvolvidos pela falta de investimento por parte das empresas.

## Como rodar o projeto

Requisitos: Python 3.10+, Node.js e npm. Inicie cada servidor em um terminal
separado, a partir da raiz do repositório.

### Back-end (Django)

```bash
cd back-end
python -m venv venv
source venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

O comando acima usa a ativação do ambiente virtual no Linux/macOS. No Windows,
ative-o com `.\venv\Scripts\Activate` no PowerShell.

### Front-end

```bash
cd front-end
npm install
npm start
```

Abra `http://localhost:3000`. O front-end chama a API em
`http://localhost:8000`; mantenha os dois servidores ativos. O Django permite
por padrão as origens `http://localhost:3000` e `http://127.0.0.1:3000`.

Para criar uma conta, use o link **Cadastre-se** na tela de login. Para entrar
com uma conta existente, use o nome de usuário e a senha cadastrados.
Na página de projetos, use **Criar projeto** para publicar um projeto. Para
aparecer no diretório de contatos, abra seu perfil, clique em **Editar** e
ative a opção de compartilhamento; ela fica desativada por padrão.

## Linguagems Utilizadas
* Javascript (Backend e Frontend)

## Frameworks e Bibliotecas Utilizadas
* Node.js (Ambiente de execução)

<br>

## SESSÃO BACK-END

Esta seção contém o guia completo para configuração, instalação de dependências e execução do servidor **Back-end (Django / Python)** do projeto **Hub de Projetos Pernambucanos**.

---

## 1. Pré-requisitos

- **Python 3.10+** instalado
- **Git** (caso vá clonar o repositório)

---

## 2. Passo a Passo para Execução

### Passo 1: Entrar na pasta do Back-end
Toda a execução de comandos, configurações e servidor devem ser realizados estritamente dentro da pasta `back-end`:

```bash
cd back-end
```

### Passo 2: Criar e Ativar o Ambiente Virtual (`venv`)

1. **Criar o ambiente isolado:**
   ```bash
   python -m venv venv
   ```

2. **Ativar o ambiente:**
   - **Windows (PowerShell):**
     ```powershell
     .\venv\Scripts\Activate
     ```
   - **Windows (CMD):**
     ```cmd
     .\venv\Scripts\activate.bat
     ```
   - **Linux / macOS:**
     ```bash
     source venv/bin/activate
     ```

> **Nota:** Certifique-se de que o identificador `(venv)` está visível no seu terminal antes de prosseguir.

### Passo 3: Instalar as Dependências

Com o ambiente virtual ativado, instale os pacotes listados no `requirements.txt`:

```bash
python -m pip install -r requirements.txt
```

### Passo 4: Configurar Variáveis de Ambiente (`.env`)

Crie um arquivo `.env` dentro do diretório `back-end/` (no mesmo nível do `manage.py`) com o seguinte conteúdo:

```env
SECRET_KEY=sua-chave-secreta-aqui
DEBUG=True
```

### Passo 5: Executar Migrações do Banco de Dados

Para gerar e aplicar a estrutura das tabelas no banco de dados local (SQLite):

```bash
python manage.py makemigrations
python manage.py migrate
```

### Passo 6: Iniciar o Servidor

Execute o comando para subir o servidor de desenvolvimento:

```bash
python manage.py runserver
```

O servidor estará acessível em: `http://127.0.0.1:8000/`

---
*Para encerrar a execução do servidor, pressione `CTRL + C` no terminal.*

## Endpoints da API

Todas as rotas abaixo usam o prefixo `http://127.0.0.1:8000/api/`.

- `POST auth/register/`: cria usuário.
- `POST token/`: login e emissão dos tokens JWT.
- `POST token/refresh/`: renova o access token.
- `GET/PATCH/DELETE auth/me/`: consulta, edita ou exclui o usuário autenticado.
- `POST auth/logout/`: invalida o refresh token enviado no campo `refresh`.
- `GET/POST projetos/`: lista ou cria projetos do usuário autenticado.
- `GET/PATCH/PUT/DELETE projetos/<id>/`: consulta, edita ou exclui um projeto próprio.

O frontend deve enviar o access token no cabeçalho `Authorization: Bearer <token>`.
As origens permitidas para CORS são configuradas por `CORS_ALLOWED_ORIGINS` no `.env`.