plugins {
    kotlin("jvm") version "2.2.20"
}

group = "org.healy"
version = "1.0-SNAPSHOT"

repositories {
    mavenCentral()
}

dependencies {
    testImplementation(kotlin("test"))
}

tasks.test {
    useJUnitPlatform()
}
kotlin {
    jvmToolchain(21)
}
apply {
    plugin("kotlin")
    plugin("application")
}

configure<JavaApplication> {
    mainClass = "org.healy.Main"
}