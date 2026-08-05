# Desktop legacy et iOS

## 1. Client desktop Swing

`desktop-legacy/` contient l'application historique Java Swing. Elle comprend personnes, dépenses, tableaux et résumé. Elle a été mise à jour pour reconnaître le type de dépense de séjour, mais elle ne partage pas automatiquement toutes les fonctions du backend moderne.

Usage : référence fonctionnelle, démonstration locale ou secours de compréhension. Elle ne doit pas être considérée comme le client principal ni comme une interface pleinement compatible avec l'authentification, invitations, audit et multi-voyage modernes.

Fichiers principaux :

- `Main` et `MainFrame` : démarrage/navigation ;
- `AppState` et `DataStore` : état/persistance locale ;
- `Person`, `Expense`, `Balance`, `Settlement` : modèles ;
- `BalanceService` : calcul historique ;
- `PersonPanel`, `ExpensePanel`, `SummaryPanel` : interface ;
- modèles de tableaux et utilitaires UI.

Avant toute évolution, décider si le desktop doit rester aligné. Par défaut, ne pas bloquer une évolution web/Android pour une parité Swing, mais documenter l'écart.

## 2. Dossier iOS

`mobile-ios/` est un placeholder documentaire. Il ne contient pas de projet Xcode, de code Swift, de client API ni de tests.

Pour démarrer iOS :

1. définir la version minimale iOS ;
2. créer un projet SwiftUI ;
3. générer ou écrire un client API Bearer ;
4. stocker le token dans Keychain ;
5. reproduire les modèles et parcours ;
6. couvrir session expirée, URL beta et erreurs réseau ;
7. ajouter un pipeline de build/test macOS.

Aucune estimation de parité ne doit supposer que le dossier actuel constitue une application.
