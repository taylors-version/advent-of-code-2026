import Queue from 'yocto-queue';

const tiles = ['|', '-', 'F', '7', 'L', 'J']
const block_left = ['#', '|', '7', 'J']
const forces_left = ['-', 'F', 'L']
const block_right = ['#', '|', 'F', 'L']
const forces_right = ['-', '7', 'J']
const block_up = ['#', '-', 'L', 'J']
const forces_up = ['|', 'F', '7']
const block_down = ['#','-', 'F', '7']
const forces_down = ['|', 'L', 'J']

class ObjectSet extends Set{
    add(elem){
        return super.add(typeof elem === 'object' ? JSON.stringify(elem) : elem);
    }
    has(elem){
        return super.has(typeof elem === 'object' ? JSON.stringify(elem) : elem);
    }
}

function forced_up(x,y,grid){
   return (y!==0 && forces_up.includes(grid[y-1][x]))
}
function forced_down(x,y,grid){
    return (y!==grid.length-1 && forces_down.includes(grid[y+1][x]))
}
function forced_left(x,y,grid){
    return (x!==0 && forces_left.includes(grid[y][x-1]))
}
function forced_right(x,y,grid){
    return (x!==grid[0].length-1 && forces_right.includes(grid[y][x+1]))
}
function blocked_up(x,y,grid, blockers){
    const b = blockers.get(JSON.stringify([x,y]))
    const blocks = b === undefined ? [] : JSON.stringify(b)
    return (y===0 || block_up.includes(grid[y-1][x]) || blocks.includes([x,y-1]))
}
function blocked_down(x,y,grid, blockers){
    const b = blockers.get(JSON.stringify([x,y]))
    const blocks = b === undefined ? [] : JSON.stringify(b)
    return (y===grid.length-1 || block_down.includes(grid[y+1][x]) || blocks.includes([x,y+1]))
}
function blocked_left(x,y,grid, blockers){
    const b = blockers.get(JSON.stringify([x,y]))
    const blocks = b === undefined ? [] : JSON.stringify(b)
    return (x===0 || block_left.includes(grid[y][x-1]) || blocks.includes([x-1,y]))
}
function blocked_right(x,y,grid,blockers){
    const b = blockers.get(JSON.stringify([x,y]))
    const blocks = b === undefined ? [] : JSON.stringify(b)
    return (x===grid[0].length-1 || block_right.includes(grid[y][x+1]) || blocks.includes([x+1][y]))
}

function can_be_worked_out(x,y,grid, blockers){
    return get_trace(x,y,grid, blockers)!=='.'
}

function get_trace(x,y,grid, blockers){
    if((forced_up(x,y,grid)&&forced_down(x,y,grid))||
        (blocked_left(x,y,grid, blockers)&&blocked_right(x,y,grid, blockers))){
        return '|'
    }
    if((forced_left(x,y,grid)&&forced_right(x,y,grid))||
        (blocked_up(x,y,grid, blockers)&&blocked_down(x,y,grid, blockers))){
        return '-'
    }
    if((forced_right(x,y,grid)&&forced_down(x,y,grid))||
        (blocked_up(x,y,grid, blockers)&&blocked_left(x,y,grid, blockers))){
        return 'F'
    }
    if((forced_left(x,y,grid)&&forced_down(x,y,grid))||
        (blocked_up(x,y,grid, blockers)&&blocked_right(x,y,grid, blockers))){
        return '7'
    }
    if((forced_right(x,y,grid)&&forced_up(x,y,grid))||
        (blocked_down(x,y,grid, blockers)&&blocked_left(x,y,grid, blockers))){
        return 'L'
    }
    if((forced_left(x,y,grid)&&forced_up(x,y,grid))||
        (blocked_down(x,y,grid, blockers)&&blocked_right(x,y,grid, blockers))){
        return 'J'
    }
    return '.'
}

function find_lines(grid){
    let lines = new ObjectSet()
    let seen = new ObjectSet()

    for(let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            let trace = grid[y][x]
            if(trace==='.' || trace==='#'){
                continue
            }
            if(!seen.has([x,y])){
                seen.add([x,y])
                let a = []
                let b = []
                switch (trace){
                    case '|':
                        a = find_line_end(x, y-1, grid, new ObjectSet([[x,y]]))
                        b = find_line_end(x, y+1, grid, new ObjectSet([[x,y]]))
                        break
                    case '-':
                        a = find_line_end(x-1, y, grid, new ObjectSet([[x,y]]))
                        b = find_line_end(x+1, y, grid, new ObjectSet([[x,y]]))
                        break
                    case 'F':
                        a = find_line_end(x, y+1, grid, new ObjectSet([[x,y]]))
                        b = find_line_end(x+1, y, grid, new ObjectSet([[x,y]]))
                        break
                    case '7':
                        a = find_line_end(x, y+1, grid, new ObjectSet([[x,y]]))
                        b = find_line_end(x-1, y, grid, new ObjectSet([[x,y]]))
                        break
                    case 'L':
                        a = find_line_end(x+1, y, grid, new ObjectSet([[x,y]]))
                        b = find_line_end(x, y-1, grid, new ObjectSet([[x,y]]))
                        break
                    case 'J':
                        a = find_line_end(x-1, y, grid, new ObjectSet([[x,y]]))
                        b = find_line_end(x, y-1, grid, new ObjectSet([[x,y]]))
                        break
                }

                for(let x of a[1]){
                    seen.add(x)
                }
                for(let x of b[1]){
                    seen.add(x)
                }
                lines.add([a[0], b[0]])
            }
        }
    }
    return lines
}

function find_line_end(x, y, grid, visited){
    let place = grid[y][x]
    //print_grid(grid)
    console.log("x: "+x+", y: "+y+", place: "+place+", visited size: " + visited.size)
    // if(x===77 && y===0 && place==='F'){
    //     print_grid(grid)
    //     let ben = "hi"
    // }
    visited.add([x,y])
    if(place === '.' || visited.size > 1000000){
        return [[x,y],visited]
    }
    switch (place){
        case '|':
            if(visited.has([x,y-1])){
                return find_line_end(x, y+1, grid, visited)
            }else{
                return find_line_end(x, y-1, grid, visited)
            }
        case '-':
            if(visited.has([x-1,y])){
                return find_line_end(x+1, y, grid, visited)
            }else{
                return find_line_end(x-1, y, grid, visited)
            }
        case 'F':
            if(visited.has([x,y+1])){
                return find_line_end(x+1, y, grid, visited)
            }else{
                return find_line_end(x, y+1, grid, visited)
            }
        case '7':
            if(visited.has([x,y+1])){
                return find_line_end(x-1, y, grid, visited)
            }else{
                return find_line_end(x, y+1, grid, visited)
            }
        case 'L':
            if(visited.has([x,y-1])){
                return find_line_end(x+1, y, grid, visited)
            }else{
                return find_line_end(x, y-1, grid, visited)
            }
        case 'J':
            if(visited.has([x,y-1])){
                return find_line_end(x-1, y, grid, visited)
            }else{
                return find_line_end(x, y-1, grid, visited)
            }
    }
}

function simple_resolve(grid, blockers){
    const queue = new Queue();

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            if(x===0 && y===9){
                const ben = "hi"
            }
            if(grid[y][x]==='.' && can_be_worked_out(x, y, grid, blockers)){
                queue.enqueue([x,y])
            }
        }
    }

    while(queue.size > 0){
        let point = queue.dequeue()
        const max_y = grid.length-1
        const max_x = grid[0].length-1
        let x = point[0]
        let y = point[1]

        grid[y][x] = get_trace(x, y, grid, blockers)
        for (let dy = y-1; dy <= y+1; dy++){
            for(let dx = x-1; dx <= x+1; dx++){
                if(dx>=0 && dx<=max_x && dy>=0 && dy<=max_y && grid[dy][dx]==='.' && can_be_worked_out(dx, dy, grid, blockers)){
                    queue.enqueue([dx,dy])
                }
            }
        }
    }
    return grid
}

function get_touching_pairs(line){
    let pairs = []
    for(let p of line){
        let l = JSON.parse(p)
        let a = l[0]
        let b = l[1]
        if(a[0]===b[0] && Math.abs(a[1]-b[1])===1){
            pairs.push([a,b])
        }else if(a[1]===b[1] && Math.abs(a[0]-b[0])===1){
            pairs.push([a,b])
        }
    }
    return pairs
}

function is_grid_resolved(grid){
    for(let y = 0; y < grid.length; y++){
        for(let x = 0; x < grid[y].length; x++){
            if(grid[y][x]==='.'){
                return false
            }
        }
    }
    return true
}

function get_grid_score(grid){
    let result = 0

    for(let y = 0; y < grid.length; y++){
        for(let x = 0; x < grid[y].length; x++){
            const char = grid[y][x]
            if(tiles.includes(char)){
                let i = 1+y+(1000*x)
                switch (char){
                    case '|':
                        i = i * 2
                        break
                    case '-':
                        i = i * 3
                        break
                    case 'F':
                        i = i * 5
                        break
                    case '7':
                        i = i * 7
                        break
                    case 'L':
                        i = i * 11
                        break
                    case 'J':
                        i = i * 13
                }
                result += i
            }
        }
    }

    return result
}

function print_grid(grid){
    for(let y = 0; y < grid.length; y++){
        let line = ""
        for(let x = 0; x < grid[y].length; x++){
            line+=grid[y][x]
        }
        console.log(line)
    }
    console.log(" ")
}

export function part1(input) {
    let grid = []

    const lines = input.split("\n")

    for (let y = 0; y < lines.length; y++) {
        grid[y] = []
        const chars = lines[y].split("")
        for (let x = 0; x < chars.length; x++) {
            grid[y][x] = chars[x]
        }
    }
    grid = simple_resolve(grid, new Map())
    return get_grid_score(grid)
}

export function part2(input) {
    let grid = []
    const blockers = new Map()

    const lines = input.split("\n")

    for (let y = 0; y < lines.length; y++) {
        grid[y] = []
        const chars = lines[y].split("")
        for (let x = 0; x < chars.length; x++) {
            grid[y][x] = chars[x]
        }
    }
    grid = simple_resolve(grid, blockers)


    for (let y = 0; y < grid.length; y++){
        let line = ""
        for(let x = 0; x < grid[y].length; x++){
            line += grid[y][x]
        }
    }
    print_grid(grid)
    let carry_on = true
    let count = 0
    while(carry_on){
        let lines = [...find_lines(grid)]
        let pairs = get_touching_pairs(lines)
        if(pairs.length === 0){
            carry_on = false
            break
        }
        for(let pair of pairs) {
            let a = pair[0]
            let b = pair[1]
            let maybe_blocks = blockers.get(JSON.stringify(a))
            let blocks = []
            if(maybe_blocks !== undefined){
                blocks = JSON.parse(maybe_blocks)
            }
            blocks.push(b)
            blockers.set(JSON.stringify(a), JSON.stringify(blocks))
            maybe_blocks = blockers.get(JSON.stringify(b))
            if(maybe_blocks !== undefined){
                blocks = JSON.parse(maybe_blocks)
            }else{
                blocks = []
            }
            blocks.push(a)
            blockers.set(JSON.stringify(b), JSON.stringify(blocks))
        }
        grid = simple_resolve(grid, blockers)
        carry_on = !is_grid_resolved(grid)
        count++
        console.log("count: " + count)
    }

    print_grid(grid)
    return get_grid_score(grid)
}
