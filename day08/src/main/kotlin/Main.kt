@file:JvmName("Main")
package org.healy

import java.io.File

fun main() {
    val day08 = Day08()
    val input = File("src/main/resources/input.txt").readLines()

    println("part 1: " + day08.part1(input))
    println("part 2: " + day08.part2(input))

}