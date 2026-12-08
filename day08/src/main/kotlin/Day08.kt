package org.healy

class Day08 {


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

}