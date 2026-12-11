def puzzle1(data):
    acc = 2026
    for line in data:
        pieces = line.split()
        process = False
        if not "if" in line:
            process = True
        else:
            val = int(pieces[8])
            if pieces[7] == "<":
                process = acc < val
            else:
                process = acc > val
        if process:
            if pieces[2] == "acc":
                acc += int(pieces[4])
            else:
                val = int(pieces[2])
                if pieces[3] == "+":
                    acc = val + acc
                else:
                    acc = val - acc



    return acc



if __name__ == '__main__':
    with open("input.txt") as f:
        file = f.read()
        print(puzzle1(file.splitlines()))