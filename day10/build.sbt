import scala.collection.immutable.Seq

ThisBuild / version := "0.1.0-SNAPSHOT"

ThisBuild / scalaVersion := "3.3.9"

lazy val root = (project in file("."))
  .settings(
    name := "Day10"
  )
ThisBuild / libraryDependencies := Seq(
  "org.scalatest" %% "scalatest" % "3.2.20" % Test,
  "org.playframework" %% "play-json" % "3.0.6"
)