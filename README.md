<div align="center">
  <h1>🚀 Projet Social (Clone X/Twitter) avec IA (Grok)</h1>
  <p><strong>Un réseau social complet, rapide et intelligent construit sur la stack AdonisJS 6.</strong></p>
</div>

---

## 📖 À propos

Ce projet est un réseau social complet incluant un système de gestion de profils complet (Follow, Block, Profils Privés), des interactions sociales interactives (Tweets, Likes, Hashtags) et une intégration avancée d'Intelligence Artificielle (Grok) pour assister la rédaction de contenu.

---

## 🛠️ Installation & Démarrage rapide

Assurez-vous d'avoir configuré votre base de données (PostgreSQL, SQLite, ou MySQL selon votre `.env`) puis lancez ces commandes :

```bash
# 1. Installer les dépendances
npm install

# 2. Exécuter les migrations de la base de données
node ace migration:run

# 3. Charger le jeu de données initial (Admin, Utilisateurs et Tweets)
node ace db:seed

# 4. Lancer le serveur de développement
npm run dev
```

---

## 🔐 Identifiants de Test (Générés par le Seeder)

Une fois la commande `node ace db:seed` exécutée avec succès, l'application est prête à être testée avec des données existantes (10 comptes fictifs, 50 tweets incluant likes et hashtags). 

Vous pouvez vous connecter avec le compte Administrateur suivant :

- **Email :** `admin@admin.com`
- **Mot de passe :** `password`

> **Astuce :** Ces tweets peuplent la timeline dès le premier lancement pour rendre l'application directement "vivante".

---

## 🧠 Intégration Technique : Intelligence Artificielle (Grok)

L'application intègre un assistant sarcastique et intuitif inspiré de **Grok**, destiné à enrichir l'expérience utilisateur de manière asynchrone.

### Architecture et Fonctionnement

1. **Intégration et API (`GrokService`) :** L'intelligence est pilotée via le SDK `openai` (modèle `gpt-3.5-turbo`) et configurée grâce à la variable `OPENAI_API_KEY` stockée dans le fichier `.env`. Le service encapsule de multiples prompts "système" (system prompt) pour forcer un ton décontracté, sarcastique et intelligent, propre à l'identité "Grok".
2. **Mécanisme de Tolérance (Fallback) :** Idéal pour une expérience de développement simplifiée — si aucune clé d'API n'est renseignée dans votre fichier `.env`, l'application utilise automatiquement un système de "Mocks". Les requêtes interceptent alors des réponses de test en dur codées localement pour garantir la stabilité du développement (sans générer d'erreurs ni coûter de crédits API).
3. **Fonctionnalités Clés Implémentées :**
   - **Génération d'Idées (Tweets) :** Via `POST /api/grok/tweet`, l'utilisateur renseigne un simple prompt. L'IA rédige un tweet accrocheur en imposant une limite stricte de longueur et de mise en forme (sans hashtags).
   - **Génération de Hashtags :** Via `POST /api/grok/hashtags`, l'IA scanne le texte intégral rédigé par l'utilisateur et génère 3 à 5 hashtags pertinents, souvent teintés d'une légère touche d'humour.
   - **Analyse du Profil (Vibe Check) :** Le service analyse le contenu des 10 derniers posts d'un utilisateur et en extrait une ligne sarcastique résumant le "style de l'utilisateur" tel que perçu par l'IA.

Techniquement, ces fonctionnalités sont consommées depuis l'interface client (Frontend) de manière totalement asynchrone (Ajax/Fetch vers les endpoints JSON de l'API AdonisJS) garantissant ainsi qu'il n'y ait aucun blocage ou ralentissement durant le rendu des pages Edge de l'application.

---

## 🏗️ Stack Technique
- **Backend & API :** [AdonisJS 6](https://adonisjs.com/) (Node.js)
- **Base de Données :** Lucid ORM
- **Moteur de rendu Web :** Edge.js
- **IA Modelisation :** OpenAI GPT-3.5 Turbo
- **Validation :** VineJS

<div align="center">
  <sub>Développé avec ❤️ via AdonisJS</sub>
</div>
