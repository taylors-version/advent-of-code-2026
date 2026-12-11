def parse_input(data):
    algorithm = []
    for line in data:
        pieces = line.split()
        adding = pieces[2] == "acc"
        val = int(pieces[4] if adding else pieces[2])
        cond, comp = (pieces[7], int(pieces[8])) if len(pieces) > 5 else (None, 0)
        algorithm.append((adding, val, cond, comp))
    return algorithm

def merge_ranges(ranges):
    merged = []
    for a,b in sorted(ranges):
        if merged and a <= merged[-1][1] +1:
            merged[-1] = (merged[-1][0], max(merged[-1][1], b))
        else:
            merged.append((a,b))
    return merged

def puzzle1(data):
    acc = 2026
    algo = parse_input(data)
    for add, val, cond, comp in algo:
        if cond == "<" and not acc < comp or cond == ">" and not acc > comp:
            continue
        acc = acc + val if add else val - acc

    return acc

def puzzle2(data):
    algo = reversed(parse_input(data))
    bound = 10**32
    ranges = [(2026,2026)]
    for add, val, cond, comp in algo:
        lo, hi = -bound, bound
        if cond == "<":
            hi = comp - 1
        elif cond == ">":
            lo = comp + 1
        found = []
        for a, b in ranges:
            poss_a, poss_b = (a-val, b-val) if add else (val-b, val-a)
            if max(poss_a, lo) <= min(poss_b, hi):
                found.append((max(poss_a, lo), min(poss_b, hi)))
            if cond == "<" and max(a, comp) <= b:
                found.append((max(a, comp), b))
            if cond == ">" and a <= min(b, comp):
                found.append((a, min(b, comp)))
        ranges = merge_ranges(found)
    return sum(b - a + 1 for a,b in ranges)

if __name__ == '__main__':
    with open("input.txt") as f:
        file = f.read()
        print(puzzle1(file.splitlines()))
        print(puzzle2(file.splitlines()))