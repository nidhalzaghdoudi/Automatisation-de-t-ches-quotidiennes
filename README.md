# 🤖 AutoWeb Agent — Automatisation des interactions web

> **Projet de Fin d'Année (PFA) — 2024/2025**  
> Agent intelligent d'automatisation des tâches web quotidiennes (e-mails, réunions Google Meet) piloté par le langage naturel.

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Flask](https://img.shields.io/badge/Flask-API-000000?style=for-the-badge&logo=flask&logoColor=white)
![Selenium](https://img.shields.io/badge/Selenium-Web%20Automation-43B02A?style=for-the-badge&logo=selenium&logoColor=white)
![spaCy](https://img.shields.io/badge/spaCy-NLP-09A3D5?style=for-the-badge&logo=spacy&logoColor=white)
![Google API](https://img.shields.io/badge/Google%20API-Meet%20%7C%20Gmail-4285F4?style=for-the-badge&logo=google&logoColor=white)

---

## 📌 Description du projet

**AutoWeb Agent** est un système d'automatisation intelligent permettant à un utilisateur d'exécuter des tâches web complexes à partir de simples instructions en **langage naturel**.

L'agent analyse l'intention de l'utilisateur grâce au traitement du langage naturel (NLP), puis interagit de manière autonome avec les applications web pour :

- 📧 **Envoyer des e-mails** (via Gmail)
- 📅 **Planifier des réunions Google Meet** (via Google Calendar API)
- 🌐 **Automatiser des interactions web** en temps réel (clics, formulaires, navigation)

---

## 🏗️ Architecture du projet

```
PFA2/
├── frontend/                  # Interface utilisateur React
│   ├── public/
│   └── src/
│       ├── App.js             # Formulaire de saisie en langage naturel
│       ├── App.css
│       └── index.js
│
├── backend/                   # Agent Python (NLP + Automatisation)
│   ├── app.py                 # Serveur Flask — API REST
│   ├── agent/
│   │   ├── nlp_parser.py      # Analyse des intentions avec spaCy
│   │   ├── email_handler.py   # Envoi d'e-mails via Gmail API
│   │   ├── meet_handler.py    # Création de réunions Google Meet
│   │   └── web_automator.py   # Automatisation Selenium / PyAutoGUI
│   └── requirements.txt
│
├── credentials/               # Clés OAuth Google (non versionnées)
├── .env                       # Variables d'environnement
├── .gitignore
└── README.md
```

---

## ✨ Fonctionnalités principales

| Fonctionnalité | Description | Technologie |
|---|---|---|
| 🧠 **NLP — Analyse d'intention** | Comprend les instructions en langage naturel | spaCy |
| 📧 **Envoi d'e-mails** | Compose et envoie des e-mails depuis Gmail | Gmail API / Selenium |
| 📅 **Planification de réunions** | Crée des événements Google Meet automatiquement | Google Calendar API |
| 🖱️ **Automatisation UI** | Contrôle la souris/clavier pour interagir avec les sites | PyAutoGUI |
| 🌐 **Navigation web** | Navigue et remplit des formulaires web en autonomie | Selenium WebDriver |
| 🖥️ **Interface utilisateur** | Saisie des instructions via une interface web React | React 19 |

---

## 🚀 Technologies utilisées

### Backend (Python)
- **[spaCy](https://spacy.io/)** — Traitement du langage naturel (NLP), extraction d'entités et d'intentions
- **[Selenium](https://selenium-python.readthedocs.io/)** — Automatisation du navigateur web
- **[PyAutoGUI](https://pyautogui.readthedocs.io/)** — Contrôle de la souris et du clavier
- **[Google API (Gmail + Calendar)](https://developers.google.com/gmail/api)** — Envoi d'e-mails et planification de réunions
- **[Flask](https://flask.palletsprojects.com/)** — API REST backend

### Frontend (React)
- **[React 19](https://react.dev/)** — Interface web moderne
- **[Create React App](https://create-react-app.dev/)** — Bootstrapping

---

## ⚙️ Prérequis

- [Python 3.10+](https://www.python.org/)
- [Node.js 18+](https://nodejs.org/)
- [Google Chrome](https://www.google.com/chrome/) + ChromeDriver compatible
- Un compte Google avec les APIs Gmail & Calendar activées

---

## 🏗️ Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/<votre-username>/PFA2.git
cd PFA2
```

---

### 2. Configuration Google API

1. Rendez-vous sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un projet et activez les APIs : **Gmail API** et **Google Calendar API**
3. Téléchargez le fichier `credentials.json` (OAuth 2.0)
4. Placez-le dans le dossier `credentials/`

---

### 3. Backend Python

```bash
# Créer et activer l'environnement virtuel
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt

# Télécharger le modèle spaCy français
python -m spacy download fr_core_news_md
```

Créer le fichier `.env` à la racine :

```env
FLASK_ENV=development
FLASK_PORT=5000
GOOGLE_CREDENTIALS_PATH=./credentials/credentials.json
GOOGLE_TOKEN_PATH=./credentials/token.json
SENDER_EMAIL=votre_email@gmail.com
```

Lancer le serveur Flask :

```bash
python backend/app.py
```

> ✅ L'API sera disponible sur **http://127.0.0.1:5000**

---

### 4. Frontend React

```bash
cd frontend

# Installer les dépendances
npm install

# Lancer en mode développement
npm start
```

> ✅ L'interface sera accessible sur **http://localhost:3000**

---

## 🖥️ Utilisation

1. Ouvrez votre navigateur sur **http://localhost:3000**
2. Saisissez une instruction en langage naturel, par exemple :
   - *"Envoie un email à ahmed@example.com pour lui rappeler la réunion de demain"*
   - *"Planifie une réunion Google Meet avec sarah@gmail.com demain à 14h"*
3. L'agent analyse l'intention, extrait les entités (destinataire, date, heure) et exécute l'action automatiquement.

---

## 🔌 API Endpoints

| Méthode | Endpoint | Description |
|---|---|---|
| `POST` | `/api/execute` | Exécute une instruction en langage naturel |
| `GET` | `/send_email` | Déclenche l'envoi d'un email (mode simple) |
| `POST` | `/api/schedule_meet` | Planifie une réunion Google Meet |
| `GET` | `/api/status` | Statut de l'agent |

---

## 🧪 Tests

```bash
# Tests backend
cd backend
python -m pytest tests/

# Tests frontend
cd frontend
npm test
```

---

## 🔒 Sécurité & Bonnes pratiques

> ⚠️ **Ne commitez jamais** les fichiers suivants sur GitHub :
> - `.env`
> - `credentials/credentials.json`
> - `credentials/token.json`
> - `venv/`

Ces fichiers sont déjà exclus par le `.gitignore`.

---

## 🛠️ Dépendances Python principales

```
flask
flask-cors
spacy
selenium
pyautogui
google-auth
google-auth-oauthlib
google-auth-httplib2
google-api-python-client
python-dotenv
```

---

## 🗺️ Roadmap

- [x] Interface utilisateur (formulaire d'envoi d'e-mail)
- [x] API Flask de base
- [ ] Intégration spaCy pour l'analyse NLP
- [ ] Automatisation Gmail via Selenium
- [ ] Intégration Google Calendar API (Google Meet)
- [ ] Contrôle PyAutoGUI pour les interactions UI locales
- [ ] Support multilingue (FR / EN / AR)
- [ ] Déploiement Docker

---

## 👨‍💻 Auteur

**Nidhal Zaghdoudi**  
Étudiant en Informatique — Projet de Fin d'Année 2024/2025

---

## 📄 Licence

Ce projet est sous licence [MIT](LICENSE).
