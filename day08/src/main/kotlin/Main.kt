package org.healy

import java.io.File

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
fun main() {
    val day08 = Day08()
    val input = File("src/main/resources/input.txt").readLines()

    println("part 1: " + day08.part1(input))

}