# CLAUDE.md

## Inclusions

Dans le fichier CLAUDE.md, j'ai inclus les commandes fréquemment utilisées pour le développement, l'assurance qualité et l'exécution de l'application. J'ai également décrit l'architecture du projet, en mettant en évidence le point d'entrée, la structure des routes, la couche de données et les tests. De plus, j'ai précisé les conventions à suivre, notamment la séparation des préoccupations et la structure de l'API. 

## Retraits

J'ai volontairement retiré les instructions de linting car elles ne sont pas essentielles pour l'utilisation de Claude Code et peuvent être exécutées manuellement si nécessaire.

## Validation
J'ai validé que le fichier CLAUDE.md est bien chargé avec l'instruction `/memory`.
Résultat : `Project instructions   Checked in at ./CLAUDE.md`.


# Permissions

## Inclusions

J'ai autorisé l'exécution des tests ainsi que  l'accès à la documentation et aux fichiers de code source pour permettre une meilleure compréhension du projet.  

## Exclusions

J'ai empêché l'exécution des `git push --force` pour éviter de perdre la traçabilité, ainsi que la lecture des fichiers de configuration (comme .env) pour éviter les fuites de données. 

## Sur demande 

J'ai imposé une demande d'autorisation pour les `git push` afin de garantir que les modifications apportées au projet sont validées par un humain avant d'être intégrées.

## Validation

J'ai validé que les permissions sont bien configurées avec l'instruction `/permissions`.
Résultat : 

| Allow | Deny | Ask |
|-------|------|---------|
|  Bash(npm test:*) | Bash(git push --force:*);  Read(./.env) |   Bash(git push:*) |