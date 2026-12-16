-- Données initiales (à exécuter dans l'onglet SQL de phpMyAdmin, base smartstage)
INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
('Développeur Web Full Stack', 'TechMaroc', 'Rabat', 'Développement Web', '3 mois', 'Participer au développement d''une application web avec React et NestJS.'),
('Data Analyst Junior', 'DataCasa', 'Casablanca', 'Data Science', '2 mois', 'Nettoyer, analyser et visualiser des données avec Python et pandas.'),
('Assistant Ingénieur IA', 'AI Labs', 'Rabat', 'Intelligence Artificielle', '4 mois', 'Entraîner et évaluer des modèles de machine learning.'),
('Administrateur Réseaux', 'NetSolutions', 'Marrakech', 'Réseaux', '2 mois', 'Superviser le réseau et assister les utilisateurs.'),
('Développeur Mobile Flutter', 'AppFactory', 'Béni Mellal', 'Développement Mobile', '3 mois', 'Créer une application mobile multiplateforme avec Flutter.');
-- Requêtes SQL de consultation (étape 7)
-- SELECT * FROM stages;
-- SELECT * FROM stages WHERE id = 1;
-- SELECT * FROM stages WHERE ville = 'Rabat';
