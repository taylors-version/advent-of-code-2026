# advent-of-code-2026
My solutions for [Advent of Code 2026](https://adventofcode.com/2026)
Explanations of how to run each solution will be added below. Unless otherwise specified, commands should be run from the day's directory.
## DAY 1 - Zsh ⭐⭐
### How to run
Create a file named input.txt containing your puzzle input
Run `./day01.sh`
### How to test
Create a file with test data in.
Run `./day01.sh <your_test_file>`
## DAY 2 - Vyxal ⭐⭐
### How to run
Head on over to [Vyxal online](https://vyxal.github.io/latest.html) copy the contents from the relevant part into the middle section on the right hand side (the part with the "bytes" header). Add an input group and enter your input in there. Then click run  
(The solution for part 2 assumes there is exactly 1 non 'r' letter missing in your input)
### How to test
The same as above, but enter the test data and compare the expected result manually
## DAY 3 - Microsoft Excel ⭐⭐
### How to run
For Part 1, use Day03.xlsx. Copy and paste your input into the A column of the Input Worksheet (there should max 141 rows otherwise it might not work)
Read the answer in the Puzzle 1 Worksheet. 

For Part 2 - Don't! I had to export sheets to CSV and import them statically due to the vast number of `INDIRECT` functions I used (each one recalculates on _any_ cell update). Files have been uploaded to git for interest, but the spreadsheet won't update for other inputs.
### How to test
Place the test input into the A column of the Input Worksheet and compare the answer to expected
## DAY 4 - C# ⭐⭐
### How to run
Add your input to `day04/Day04/resources` as `input.txt` - Run from Visual Studio Code with the C# Dev Kit extension installed. Or run it how you would any other C# project if you know what you're doing
### How to test
Run tests from your IDE (There might be other ways - I don't know)
## DAY 5 - Rust ⭐⭐
### How to run
Place your input into resourcs/input.txt and run `cargo run`
### How to test
Run `cargo test`
## DAY 6 - Go ⭐⭐
### How to run
Place your input into input.txt and run `go run .`
### How to test
Run `go test`
## DAY 7 - Nim ⭐⭐
### How to run
Place your input into input.txt and run `nim compile --verbosity:0 --hints:off --run day07.nim`
### How to test
Run `testament run tests/category/day07test.nim`
## DAY 8 - Kotlin ⭐⭐
### How to run
Add your input into src/main/resources/input.txt and run `gradle run`
### How to test
Run `gradle test`
## DAY 9 - Javascript⭐⭐ 
### How to run
Add your input into resources/input.txt and run `npm run start`
### How to test
Still working this bit out
## DAY 10 - Scala ⭐⭐
### How to run
Add your input into src/main/resources/input.txt and run `sbt run`
Part 2 takes a long time (about 15 minutes I think), but will eventually complete
### How to test
run `sbt test`
## DAY 11 - Python ⭐⭐
### How to run
Add your input into input.txt and run `python day11.py`
### How to test
run `python day11-test.py`
