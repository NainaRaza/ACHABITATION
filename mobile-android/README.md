# Application Android

Client Kotlin/Jetpack Compose d'ACHABITATION.

## Build debug

```bash
./gradlew clean testDebugUnitTest assembleDebug
```

Sous Windows : `gradlew.bat clean testDebugUnitTest assembleDebug`.

URL debug émulateur : `http://10.0.2.2:8080/api/v1`. Pour la bêta : URL ngrok HTTPS terminée par `/api/v1`.

Une build release refuse une URL locale ou non HTTPS.

Documentation complète : [Application Android](../docs/10_APPLICATION_ANDROID.md).
