# Application Android

## 1. Stack

- Kotlin 2.0.21 ;
- Jetpack Compose ;
- Android Gradle Plugin 8.7.3 ;
- Gradle Wrapper 9.6.1 ;
- compileSdk/targetSdk 35 ;
- minSdk 26 ;
- Java/Kotlin 17 ;
- Kotlin Serialization ;
- EncryptedSharedPreferences.

Application : version `0.1.0`, code 1.

## 2. Architecture

```mermaid
flowchart LR
    UI[Écrans Compose] --> VM[MainViewModel]
    VM --> C[AchabitationClient]
    C --> API[AchabitationApi / HttpURLConnection]
    VM --> SS[SessionStorage]
    SS --> SP[SecurePreferences]
```

`MainViewModel` centralise l'état, les appels réseau et la navigation fonctionnelle. L'approche est simple pour la bêta, mais deviendra difficile à faire évoluer si le nombre d'écrans augmente fortement.

## 3. Réseau

`AchabitationClient` définit le contrat utilisé par le ViewModel. `AchabitationApi` implémente les appels avec `HttpURLConnection`. JSON : champs inconnus ignorés, valeurs par défaut encodées, entrées coercées.

Android utilise :

```http
Authorization: Bearer <accessToken>
```

Il n'utilise pas le cookie web ni le CSRF.

## 4. URL API

- Debug émulateur : `http://10.0.2.2:8080/api/v1`.
- Téléphone sur réseau local : `http://IP_DU_PC:8080/api/v1` si le pare-feu et l'écoute l'autorisent.
- Bêta ngrok : `https://xxxxx.ngrok-free.app/api/v1`.
- Release : URL HTTPS non locale obligatoire.

L'utilisateur peut configurer l'URL. La build release comporte un garde-fou contre une valeur HTTP, localhost ou 10.0.2.2.

## 5. État d'interface

`AppUiState` contient notamment :

- chargement, message et erreur ;
- URL API ;
- utilisateur, profil et expiration de session ;
- voyages et voyage sélectionné ;
- personnes, dépenses, résumé ;
- invitations, audit et aperçu d'export ;
- onglet sélectionné.

## 6. Écrans

- `AuthScreen` : inscription et connexion.
- `HomeScreen` : accueil, voyages, compte, profil, création et adhésion.
- `TripScreen` : vue voyage, contraintes et rattachement de la personne courante.
- `PersonsScreen` : liste et édition des personnes/périodes/profils.
- `ExpensesScreen` : saisie guidée des trois types de dépenses.
- `SummaryScreen` : soldes, règlements et exports.
- `InvitationsScreen` : gestion des invitations selon les droits.
- `AuditScreen` : historique administratif.
- `UiComponents` et `UiTheme` : composants et thème communs.

## 7. Stockage local

Clés persistées : URL API, userId, e-mail, nom, accessToken et voyage sélectionné.

`EncryptedSharedPreferences` chiffre clés et valeurs à l'aide d'une MasterKey. Cette API est dépréciée dans les versions récentes d'AndroidX ; une migration vers DataStore avec chiffrement via Android Keystore est une évolution recommandée, pas un blocage de bêta.

Le token doit être effacé au logout et à l'expiration de session. Il ne doit jamais apparaître dans Logcat.

## 8. Parité fonctionnelle

Android couvre les opérations principales de voyage, personnes, dépenses, résumé, invitations et audit. Les fonctions backend suivantes ne disposent pas encore d'un parcours Android complet :

- vérification et renvoi d'e-mail ;
- réinitialisation de mot de passe ;
- gestion détaillée des sessions ;
- export complet et anonymisation du compte ;
- certains contrôles administratifs avancés disponibles sur le web.

Cette différence doit être prise en compte avant d'annoncer une parité totale.

## 9. Tests

Les tests unitaires couvrent notamment : parsing des montants, création de voyage/dépense, session expirée, erreurs backend et logique du ViewModel. Il n'existe pas encore de suite instrumentée Compose complète sur émulateur dans la CI.

## 10. Build

```bash
cd mobile-android
./gradlew clean testDebugUnitTest assembleDebug
```

APK debug : généralement `app/build/outputs/apk/debug/app-debug.apk`.

Avant une release : configurer l'URL HTTPS, la signature, le versionCode/versionName, interdire le cleartext et vérifier qu'aucun secret n'est inclus dans les ressources.
