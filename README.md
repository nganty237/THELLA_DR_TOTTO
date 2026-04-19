# THENELLA - Gospel Artist Web Application

Ce projet est une application web Full-Stack pour l'artiste Gospel **THENELLA**. Il permet aux visiteurs de découvrir l'artiste et de soumettre des demandes de réservation via un formulaire connecté à un backend Node.js et une base de données MariaDB.

## 🚀 Fonctionnalités
- **Frontend** : Site vitrine responsive avec gestion multilingue (FR/EN) et slider dynamique.
- **Backend** : API REST sécurisée avec Node.js et Express.
- **Base de données** : Stockage persistant des réservations avec MariaDB (via XAMPP).
- **Sécurité** : Protection des routes admin via JWT (JSON Web Tokens).

---

## 🛠️ Prérequis
Avant de commencer, assurez-vous d'avoir installé :
1. [Node.js](https://nodejs.org/) (version 16 ou supérieure)
2. [XAMPP](https://www.apachefriends.org/fr/index.html) (pour MariaDB)

---

## 📦 Installation et Configuration

### 1. Préparer le projet
Ouvrez votre terminal dans le dossier `backend` du projet et installez les dépendances :
```bash
cd backend
npm install
```

### 2. Configurer la Base de Données (MariaDB / XAMPP)
1. Démarrez le module **MySQL** dans le panneau de contrôle de **XAMPP**.
2. Connectez-vous à votre base de données locale (ex: via l'extension VS Code ou phpMyAdmin).
3. Créez la base de données :
   ```sql
   CREATE DATABASE thella_data;
   ```
4. Exécutez le script SQL situé dans `backend/config/schema.sql` pour créer les tables nécessaires.

### 3. Configurer les variables d'environnement
Créez un fichier `.env` dans le dossier `backend` (ou utilisez celui déjà présent) avec les informations suivantes :
```env
PORT=5000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=thella_data
JWT_SECRET=votre_cle_secrete
```

---

## 🚦 Démarrage

Pour lancer le serveur backend (et servir le frontend) :
```bash
cd backend
npm run dev
```
Le site sera accessible à l'adresse : **[http://localhost:5000](http://localhost:5000)**

---

## 📂 Architecture du Projet (MVC)
- **Models** (`backend/models`) : Logique d'accès aux données MariaDB.
- **Controllers** (`backend/controllers`) : Logique métier et validation.
- **Routes** (`backend/routes`) : Définition des points d'entrée de l'API.
- **Middleware** (`backend/middleware`) : Authentification JWT et gestion des erreurs.
- **Frontend** (`frontend`) : Interface utilisateur statique.

---

## 👨‍💻 Auteur
Développé dans le cadre d'un projet académique.
