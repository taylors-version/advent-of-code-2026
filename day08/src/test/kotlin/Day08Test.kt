package org.healy

import org.junit.jupiter.api.Test
import kotlin.test.assertEquals

class Day08Test {
    val day08 = Day08()
    @Test
    fun testPart1() {
        val input = listOf<String>("Seed: abcde",
                "Password start: 60",
                "Password length: 8")

        val result = day08.part1(input)
        assertEquals("dceacbed", result)
    }

    @Test
    fun testPart2() {
        val input = listOf<String>("Seed: abcde",
            "Password start: 60",
            "Password length: 8")

        val result = day08.part2(input)
        assertEquals("edebcaac", result)
    }
}