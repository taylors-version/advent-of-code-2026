using System;

namespace Day04;

public class Day04
{
    public static void Main(String[] args)
    {
        string[] lines = File.ReadAllLines(@"resources/input.txt");

        Solver solver = new();
        Console.WriteLine("Part 1: " + solver.Part1([.. lines]));
        Console.WriteLine("Part 2: " + solver.Part2([.. lines]));
    }
}
