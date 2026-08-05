# Données personnelles et RGPD

Ce document décrit le fonctionnement technique. Il ne remplace pas un avis juridique.

## 1. Catégories de données

- identité : e-mail, nom d'affichage ;
- authentification : hash de mot de passe, sessions, user-agent, indication IP ;
- données financières : RAV, revenus et charges ;
- préférences/contraintes : alimentation, alcool, contraintes personnalisées ;
- participation : voyages, présences et nuitées ;
- transactions : payeur, montants, soldes et remboursements ;
- audit : actions, entités, auteur et date.

Certaines contraintes peuvent révéler indirectement des informations sensibles. Leur libellé libre doit être utilisé avec prudence.

## 2. Finalités

- authentifier les utilisateurs ;
- organiser les membres d'un voyage ;
- calculer la répartition des dépenses ;
- assurer la sécurité et la traçabilité ;
- permettre l'export et la continuité comptable.

## 3. Minimisation

- le web ne stocke pas le token brut ;
- la base stocke le hash des tokens ;
- l'indication IP/user-agent est limitée ;
- le RAV peut être masqué aux autres membres ;
- Supabase Auth n'est pas utilisé, évitant une duplication d'identités ;
- aucun justificatif bancaire n'est collecté.

## 4. Droits techniques disponibles

### Accès/portabilité

`GET /api/v1/auth/export` renvoie les informations de profil, voyages, personnes liées, invitations créées, audit et dépenses payées.

### Rectification

Compte et profil sont modifiables via les routes dédiées. Une personne liée peut être mise à jour par son propriétaire.

### Effacement

`DELETE /api/v1/auth/account` anonymise le compte et les personnes liées. Les écritures comptables et audit nécessaires à la cohérence sont conservés. La base légale et la durée de conservation de ces éléments doivent être définies par le responsable du traitement.

## 5. Visibilité interne

Le flag `livingRestPublic` contrôle l'exposition du profil financier d'une personne liée. La confidentialité doit être expliquée aux utilisateurs : les soldes nécessitent le calcul, mais les autres membres n'ont pas besoin de connaître le détail du RAV.

## 6. Sous-traitants et hébergement

Selon l'architecture beta : GitHub, Supabase et ngrok peuvent traiter des données techniques. Le PC personnel héberge le backend. Avant usage public, examiner localisation, contrats, DPA, sauvegardes et mécanismes de transfert éventuels.

## 7. Durées de conservation

Le code ne met pas en œuvre une politique automatique complète de purge. Il faut définir :

- sessions révoquées/expirées ;
- tokens de reset/vérification ;
- logs techniques ;
- audit ;
- voyages inactifs ;
- sauvegardes ;
- comptes anonymisés.

Puis automatiser les purges qui ne nuisent pas aux obligations comptables convenues.

## 8. Sécurité des données

- TLS via ngrok ou reverse proxy ;
- PostgreSQL SSL ;
- secrets hors Git ;
- chiffrement du disque du PC recommandé ;
- sauvegardes chiffrées ;
- moindre privilège en base ;
- journalisation sans secrets ;
- contrôle d'accès par voyage.

## 9. Documents à produire avant ouverture publique

- politique de confidentialité validée ;
- mentions légales ;
- conditions d'utilisation ;
- registre des traitements ;
- procédure d'exercice des droits ;
- procédure de violation de données ;
- contrats/sous-traitants ;
- politique de conservation.

Les anciens brouillons sont disponibles dans l'archive documentaire mais ne doivent pas être publiés sans validation.
