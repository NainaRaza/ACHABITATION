# Accessibilité web

Cette page définit les contrôles d’accessibilité attendus pour l’interface web ACHABITATION.

## Niveau cible

Objectif minimal : conformité fonctionnelle avec les usages clavier, lecteurs d’écran courants et contrastes suffisants pour une bêta privée.

Objectif de production publique : audit WCAG 2.2 AA sur les parcours principaux.

## Parcours à contrôler

- inscription ;
- connexion ;
- création d’un voyage ;
- ajout et modification d’une personne ;
- ajout d’une contrainte personnalisée au voyage ;
- création d’une dépense datée ;
- création d’une dépense globale ;
- création d’une dépense de séjour pondérée par RAV et nuitées ;
- création d’une dépense avancée ;
- consultation du résumé ;
- gestion des invitations ;
- export CSV ;
- logout ;
- session expirée.

## Contrôles manuels

- Navigation complète au clavier.
- Focus visible sur tous les éléments interactifs.
- Libellés explicites pour les champs de formulaire.
- Messages d’erreur associés au champ concerné.
- Confirmation explicite avant suppression ou révocation.
- Lecture correcte des états de chargement et d’erreur.
- Contrastes texte/fond suffisants.
- Interface utilisable sur largeur mobile.

## Contrôles automatisés recommandés

- Lighthouse Accessibility.
- Axe DevTools ou équivalent.
- Tests Playwright ciblés sur navigation clavier et attributs ARIA critiques.

## Points à surveiller

- Formulaire dépenses : densité élevée et nombreuses options conditionnelles.
- Récapitulatif des soldes : risque de tableaux difficiles à lire au lecteur d’écran.
- Messages d’erreur API : association claire avec l’action utilisateur.
- Modales ou confirmations : focus piégé et retour du focus après fermeture.
