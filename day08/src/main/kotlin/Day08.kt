package org.healy

import kotlin.math.ceil
import kotlin.math.sqrt

class Day08 {

    fun getPassword(seed: String, start: Long, length: Int): String {
        var password = ""
        for (i in 0..<length){
            var index = start + i
            while(index > seed.length){
                val step = inverseTriangleNumber(index - seed.length)
                val triangle = triangleNumber(step)
                index = step + seed.length+triangle-index
            }
            password+=seed[(index-1).toInt()]
        }

        return password
    }

    fun inverseTriangleNumber(n: Long): Int{
        val root = sqrt((1+4*2*n).toDouble())

        return ceil((root-1)/2).toInt()
    }

    fun triangleNumber(n: Int): Long{
        return n.times(n.toLong()+1) / 2
    }

    fun part1(input: List<String>): String {
        val seed = input[0].split(": ")[1]
        val start = input[1].split(": ")[1].toInt()
        val requiredLength = input[2].split(": ")[1].toInt()

        var password = seed
        var step = 1
        while (password.length < start + requiredLength){
            val substr = password.substring(step-1, step*2-1)
            password += substr.reversed();
            step++
        }

        return password.substring(start-1, start+requiredLength-1)
    }

    fun part2(input: List<String>): String {
        val seed = input[0].split(": ")[1]
        val start = input[1].split(": ")[1].toInt() + 100000000000000
        val requiredLength = input[2].split(": ")[1].toInt()

       return getPassword(seed, start, requiredLength)
    }
}