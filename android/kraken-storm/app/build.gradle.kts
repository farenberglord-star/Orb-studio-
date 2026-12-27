plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
android {
    namespace = "org.orbstudio.krakenstorm"
    compileSdk = 36
    defaultConfig {
        applicationId = "org.orbstudio.krakenstorm"
        minSdk = 26
        targetSdk = 35
        versionCode = 3
        versionName = "0.3-test"
    }
    signingConfigs { getByName("debug") { enableV1Signing = true; enableV2Signing = true; enableV3Signing = true } }
    // Test builds have their own package name, so an older copy with another signature cannot block the installation,
    // and they are not debuggable, because some phones refuse debuggable packages from the browser.
    buildTypes { debug { applicationIdSuffix = ".beta"; isDebuggable = false } }
    buildFeatures { buildConfig = true }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlinOptions { jvmTarget = "17" }
    testOptions {
        unitTests {
            isIncludeAndroidResources = true
            // Google's mirror of Maven Central: Central itself answers 429 to shared CI addresses.
            all { it.systemProperty("robolectric.dependency.repo.url", "https://maven-central.storage-download.googleapis.com/maven2") }
        }
    }
}
dependencies {
    implementation("androidx.work:work-runtime:2.10.1")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.robolectric:robolectric:4.14.1")
}
