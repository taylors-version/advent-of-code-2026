package main

import (
	"fmt"
	"math"
	"os"
	"slices"
	"strconv"
	"strings"
)

func main() {
    input, err := os.ReadFile("input.txt")
	if err != nil {
		fmt.Println("File reading error", err)
		return
	}

    res1,res2 := part1(string(input))

    fmt.Println("part 1: ", res1);
    fmt.Println("part 2: ", res2);
}

func part1(input string) (part1 int, part2 string){
    lines := strings.Split(input, "\n")
    lights := make(map[int][]int);
    lightsSet := make(map[int]bool)

    for _, line := range lines {
        name, connections := parseLight(line)
        lightsSet[name] = true;
        cons, exists := lights[name]
        if !exists {
            lights[name] = connections
        } else {
            lights[name] = append(cons, connections...)
        }
        
        for _, light := range connections {
            lightsSet[light] = true
            c, exists := lights[light]
            if !exists {
                lights[light] = []int{name}
            } else {
                lights[light] = append(c, name)
            }
        }

    }

    lineSize := int(math.Sqrt(float64(len(lights))))

    grid := make([][]int, lineSize)
    for i := range grid {
        grid[i] = make([]int, lineSize)
    }

    pos_1 := ""
    pos_2 := ""
    pos_3 := ""

    for i := range lineSize {
        for j:= range lineSize {
            foundLight := 0;
            if i==0{
                if j==0{
                    for l := range lightsSet {
                        if len(lights[l]) == 2{
                            foundLight = l
                            break;
                        }
                    }
                    
                }else if j==lineSize-1 {
                    for l := range lightsSet {
                        if len(lights[l]) == 2 && slices.Contains(lights[l], grid[i][j-1]){
                            foundLight = l
                            break;
                        }
                    }
                }else{
                    for l := range lightsSet {
                        if len(lights[l]) == 3 && slices.Contains(lights[l], grid[i][j-1]){
                            foundLight = l
                            break;
                        }
                    }
                }
            }else if i == lineSize-1{
                if j==0{
                    for l := range lightsSet {
                        if len(lights[l]) == 2 && slices.Contains(lights[l], grid[i-1][j]){
                            foundLight = l
                            break;
                        }
                    }
                    
                }else if j==lineSize-1 {
                    for l := range lightsSet {
                        if len(lights[l]) == 2 && slices.Contains(lights[l], grid[i][j-1]) && slices.Contains(lights[l], grid[i-1][j]){
                            foundLight = l
                            break;
                        }
                    }
                }else{
                    for l := range lightsSet {
                        if len(lights[l]) == 3 && slices.Contains(lights[l], grid[i][j-1]) && slices.Contains(lights[l], grid[i-1][j]){
                            foundLight = l
                            break;
                        }
                    }
                }
            }else{
                if j==0{
                    for l := range lightsSet {
                        if len(lights[l]) == 3 && slices.Contains(lights[l], grid[i-1][j]){
                            foundLight = l
                            break;
                        }
                    }
                    
                }else if j==lineSize-1 {
                    for l := range lightsSet {
                        if len(lights[l]) == 3 && slices.Contains(lights[l], grid[i][j-1]) && slices.Contains(lights[l], grid[i-1][j]){
                            foundLight = l
                            break;
                        }
                    }
                }else{
                    for l := range lightsSet {
                        if len(lights[l]) == 4 && slices.Contains(lights[l], grid[i][j-1]) && slices.Contains(lights[l], grid[i-1][j]){
                            foundLight = l
                            break;
                        }
                    }
                }
            }

            delete(lightsSet, foundLight)
            grid[i][j] = foundLight
        }
    }

    middle := lineSize/2

    part1 = grid[middle][middle];

    x,y := findAlignment(grid)


    fmt.Println("1: ", pos_1)
    fmt.Println("2: ", pos_2)
    fmt.Println("3: ", pos_3)


    part2 = fmt.Sprint(x,",",y)
    return
}

func findAlignment(grid [][]int)(x int, y int){
    x = 0
    y = 0
    permutations := matrixPermutations(grid)
    for p := range 8{
        pos1x := 0
        pos1y := 0
        pos2x := 0
        pos2y := 0
        pos3x := 0
        pos3y := 0
        posx := 0
        posy := 0
        matrix := permutations[p]
        for j := range(len(matrix)){
            for i := range(len(matrix)){
                light := matrix[i][j]
                switch light {
                    case 1:
                        pos1x = j
                        pos1y = i
                    case 2:                    
                        pos2x = j
                        pos2y = i
                    case 3:
                        pos3x = j
                        pos3y = i
                    case 2026:
                        posx = j
                        posy = i
                }
            }
        }
        if pos2x < pos1x && pos1x < pos3x && pos1y < pos3y && pos3y < pos2y{
            xDiff := 47 - pos1x
            yDiff := 30 - pos1y
            x = posx + xDiff
            y = posy + yDiff
            return
        }
    }
    return
}


func parseLight(line string) (name int, connections []int){
    a := strings.FieldsFunc(line, Split)
    values := []int{}
    for _, con := range a{
        val, err := strconv.Atoi(con)
        if err != nil {
            fmt.Println(err)
        }
        values = append(values, val)
    }

    name = values[0]
    connections = values[1:]
    return
}

func Split(r rune) bool{
    return r == '-' || r == ','
}

func matrixPermutations(grid [][]int) [][][]int{
    result := make([][][]int, 8)
    result[0] = grid
    result[1] = rotate(grid)
    result[2] = rotate(result[1])
    result[3] = rotate(result[2])
    result[4] = flipHor(grid)
    result[5] = flipVer(grid)
    result[6] = flipHor(result[1])
    result[7] = flipHor(result[3])

    return result
}

func rotate(grid [][]int) [][]int{
    result :=  make([][]int, len(grid))
    for i := range result {
        result[i] = make([]int, len(grid))
    }

    for i := range len(grid){
        for j :=range len(grid){
            result[j][(len(grid)-1) -i] = grid[i][j];
        }
    }

    return result
}

func flipHor(grid [][]int) [][]int{
    result :=  make([][]int, len(grid))
    for i := range result {
        result[i] = make([]int, len(grid))
    }

    for i := range len(grid){
        for j :=range len(grid){
            result[(len(grid)-1)-i][j] = grid[i][j];
        }
    }

    return result
}

func flipVer(grid [][]int) [][]int{
    result :=  make([][]int, len(grid))
    for i := range result {
        result[i] = make([]int, len(grid))
    }
    
    for i := range len(grid){
        for j :=range len(grid){
            result[i][(len(grid)-1)-j] = grid[i][j];
        }
    }

    return result
}