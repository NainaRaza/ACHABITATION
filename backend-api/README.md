# Backend API

API Spring Boot Java 21 d'ACHABITATION. Elle porte l'authentification, les permissions, les voyages, personnes, dépenses, calculs, exports, audit et persistance.

## Lancer en local H2

```bash
./mvnw spring-boot:run
```

## Lancer en beta PostgreSQL

Créer `.env` à la racine, puis :

```bash
./run-beta.sh
```

Sous Windows : `run-beta.bat`.

## Tester

```bash
./mvnw clean test
ACHABITATION_POSTGRES_IT=true ./mvnw test
```

## Documentation

- [Architecture backend](../docs/08_BACKEND_SPRING_BOOT.md)
- [API REST](../docs/07_API_REST.md)
- [Modèle de données](../docs/06_MODELE_DE_DONNEES.md)
- [Sécurité](../docs/11_SECURITE_AUTH_PERMISSIONS.md)
- [Configuration](../docs/12_CONFIGURATION_ENVIRONNEMENTS.md)
