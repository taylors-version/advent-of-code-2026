import std/strutils
import std/tables
import std/sets
import std/sequtils
import std/deques
import strformat
import std/algorithm
import math

type
    Coord = tuple[x: int, y: int]
    Pair = tuple[a: string, b: string]
    Relative = tuple[x: int, y: int, a: string]
    Instruction = tuple[commandType: int, coords: Coord, between: Pair, relative: Relative]

proc parse(input: string): Table[string, seq[Instruction]] = 
    var instructions = initTable[string, seq[Instruction]]()
    for line in splitLines(input):
        let splitted = split(line)
        if splitted[2] == "at":
            let xy = splitted[3].split(",")
            let coords: Coord = (parseInt(xy[0]), parseInt(xy[1]))
            let instruction: Instruction = (0, coords, ("",""), (0,0,""))
            instructions[splitted[0]] = @[instruction]
        elif splitted[2] == "between":
            let a = splitted[3]
            let b = splitted[5]
            let instruction: Instruction = (1, (0,0), (a,b), (0,0,""))
            instructions[splitted[0]] = @[instruction]
        else:
            let xy = splitted[2].split(",")
            let a = splitted[4]
            let rel: Relative = (parseInt(xy[0]), parseInt(xy[1]), a)
            let instruction: Instruction = (2, (0,0), ("",""), rel)
            instructions[splitted[0]] = @[instruction]


    return instructions

#Build an augmented matrix with A and b
#Forward-elimination to move zeroes below the diagonal.
#Back-substitution to solve from bottom-up now that we only have one unknown variable at the bottom row.
proc gaussianElimination(matrix: seq[seq[int]], b: seq[int]): seq[float] =
    let rows = len(b)
    let cols = len(matrix[0])

    var echelon = newSeq[seq[float]]()
    for i in 0 ..< len(matrix):
        var row = matrix[i]
        row.add(b[i])
        var r = newSeq[float]()
        for num in row:
            r.add(float(num))
        echelon.add(r)

    var pivotRow = 0
    var pivots = newSeq[(int, int)]()

    for col in 0 ..< cols:
        if pivotRow >= rows:
            break
        
        let best = max(toSeq(pivotRow ..< rows), proc(a, b: int):int = int(abs(echelon[a][col]) - abs(echelon[b][col])))
        if abs(echelon[best][col]) <= 0:
            continue

        let temp = echelon[pivotRow]
        echelon[pivotRow] = echelon[best]
        echelon[best] = temp
        pivots.add((pivotRow, col))

        for i in toSeq(pivotRow + 1 ..< rows):
            let factor = echelon[i][col] / echelon[pivotRow][col]
            for j in toSeq(col .. cols):
                echelon[i][j] -= factor * echelon[pivotRow][j]
        
        pivotRow += 1

    var x = newSeq[float](cols)

    for (r, col) in reversed(pivots):
        var values = newSeq[float]()
        for j in toSeq(col+1 ..< cols):
            values.add(echelon[r][j] * float(x[j]))

        let sumAx = sum(values)
        x[col] = (echelon[r][cols] - sum_ax) / echelon[r][col]

    return x


    
proc solve(target: string, instructions: Table[string, seq[Instruction]]): (int, int) =
    var locationsSet = initHashSet[string]()
    for location, commands in instructions.pairs:
        locationsSet.incl(location)
        for instruction in commands:
            let commandType = instruction.commandType
            case commandtype
            of 1:
                locationsSet.incl(instruction.between[0])
                locationsSet.incl(instruction.between[1])
            of 2:
                locationsSet.incl(instruction.relative[2])
            else: discard

    var locations = toSeq(locationsSet)
    let rows = len(locations)
    var indices = initTable[string, int]()

    for i in 0 ..< len(locations):
        indices[locations[i]] = i

    var matrix = newSeq[seq[int]]()
    var bx = newSeq[int]()
    var by = newSeq[int]()

    for location, commands in instructions.pairs:
        for instruction in commands:
            var row = newSeq[int](rows)
            let commandType = instruction.commandType
            case commandtype
            of 0:
                # location = (x,y)
                row[indices[location]] = 1
                matrix.add(row)
                bx.add(instruction.coords[0])
                by.add(instruction.coords[1])
            of 1:
                # between location = (a+b)/2
                let a = instruction.between.a
                let b = instruction.between.b
                row[indices[location]] += 2
                row[indices[a]] -= 1
                row[indices[b]] -= 1
                matrix.add(row)
                bx.add(0)
                by.add(0)
            of 2:
                # relative so +(dx, dy)
                let xDiff = instruction.relative.x
                let yDiff = instruction.relative.y
                let a = instruction.relative.a
                row[indices[location]] = 1
                row[indices[a]] = -1
                matrix.add(row)
                bx.add(xDiff)
                by.add(yDiff)
            else: discard

    let x = gaussianElimination(matrix, bx)
    let y = gaussianElimination(matrix, by)

    return (int(x[indices[target]]), int(y[indices[target]]))

proc part1*(input: string): string = 
    let lines = splitLines(input)
    var entries = initTable[string, string]()
    var known = initTable[string, (int, int)]()
    var queue = ["SHOVEL"].toDeque
    
    for line in lines:
        let splitted = split(line)
        entries[splitted[0]] = line
        if splitted[2] == "at":
            let points = splitted[3].split(",")
            known[splitted[0]] = (parseInt(points[0]), parseInt(points[1]))

    while queue.len != 0:
        let val = queue.popFirst()
        let item = entries[val]
        let splitted = split(item)
        if splitted[2] == "between":
            let a = splitted[3]
            let b = splitted[5]
            if known.contains(a) and known.contains(b):
                let x = int((known[a][0] + known[b][0])/2)
                let y = int((known[a][1] + known[b][1])/2)
                known[splitted[0]]=(x,y)
            else:
                if not known.contains(a):
                    queue.addLast(a)
                if not known.contains(b):
                    queue.addLast(b)
                queue.addLast(val)
        else:
            let a = splitted[^1]
            if known.contains(a):
                let coords = split(splitted[2], ",")
                let x = known[a][0]+parseInt(coords[0])
                let y = known[a][1]+parseInt(coords[1])
                known[splitted[0]] = (x,y)
            else:
                queue.addLast(a)
                queue.addLast(val)
                

    let x = known["SHOVEL"][0]
    let y = known["SHOVEL"][1]

    return fmt"{x},{y}"


proc part2*(input: string): string = 
    let target = "X"
    var instructions = parse(input)

    let answer = solve(target, instructions)    

    return fmt"{answer[0]},{answer[1]}"

when isMainModule:
    let fileContent = readFile("input.txt")
    echo "Part1: ", part1(fileContent)
    echo "Part2: ", part2(fileContent)