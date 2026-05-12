-- Script d'initialisation de la base de données thella_data
-- À exécuter une seule fois via ton outil de base de données (VS Code Extension ou phpMyAdmin)

CREATE DATABASE IF NOT EXISTS thella_data DEFAULT CHARACTER SET = 'utf8mb4';

USE thella_data;

-- Table : bookings
-- Stocke les demandes de réservation du formulaire
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    event_type VARCHAR(100),
    message TEXT,
    status ENUM('pending', 'read', 'archived') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table : users
-- Stocke les administrateurs du site
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Créer un admin par défaut (mot de passe: admin123)
-- Le mot de passe sera hashé par bcrypt dans l'appli
-- OPTIONNEL : supprimer après avoir créé votre vrai compte admin
-- INSERT INTO users (username, password) VALUES ('admin', '$2b$10$...');