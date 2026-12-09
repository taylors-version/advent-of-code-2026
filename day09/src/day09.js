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
function blocked_up(x,y,grid){
    return (y===0 || block_up.includes(grid[y-1][x]))
}
function blocked_down(x,y,grid){
    return (y===grid.length-1 || block_down.includes(grid[y+1][x]))
}
function blocked_left(x,y,grid){
    return (x===0 || block_left.includes(grid[y][x-1]))
}
function blocked_right(x,y,grid){
    return (x===grid[0].length-1 || block_right.includes(grid[y][x+1]))
}

function can_be_worked_out(x,y,grid){
    return get_trace(x,y,grid)!=='.'
}

function get_trace(x,y,grid){

    if((forced_up(x,y,grid)&&forced_down(x,y,grid))||
        (blocked_left(x,y,grid)&&blocked_right(x,y,grid))){
        return '|'
    }
    if((forced_left(x,y,grid)&&forced_right(x,y,grid))||
        (blocked_up(x,y,grid)&&blocked_down(x,y,grid))){
        return '-'
    }
    if((forced_right(x,y,grid)&&forced_down(x,y,grid))||
        (blocked_up(x,y,grid)&&blocked_left(x,y,grid))){
        return 'F'
    }
    if((forced_left(x,y,grid)&&forced_down(x,y,grid))||
        (blocked_up(x,y,grid)&&blocked_right(x,y,grid))){
        return '7'
    }
    if((forced_right(x,y,grid)&&forced_up(x,y,grid))||
        (blocked_down(x,y,grid)&&blocked_left(x,y,grid))){
        return 'L'
    }
    if((forced_left(x,y,grid)&&forced_up(x,y,grid))||
        (blocked_down(x,y,grid)&&blocked_right(x,y,grid))){
        return 'J'
    }
    return '.'
}

export function part1(input) {
    let grid = []
    const queue = new Queue();
    //const traces = new Set()
    const lines = input.split("\n")

    for (let y = 0; y < lines.length; y++) {
        grid[y] = []
        const chars = lines[y].split("")
        for (let x = 0; x < chars.length; x++) {
            // if(tiles.includes(chars[x])){
            //     traces.add([x,y])
            // }
            grid[y][x] = chars[x]
        }
    }

    for (let y = 0; y < lines.length; y++) {
        for (let x = 0; x < lines[y].length; x++) {
            if(grid[y][x]==='.' && can_be_worked_out(x, y, grid)){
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

        let trace = get_trace(x, y, grid)
        if (!tiles.includes(trace)){
            let ben = "hi"
        }
        grid[y][x] = trace
        //traces.add([x,y])
        for (let dy = y-1; dy <= y+1; dy++){
            for(let dx = x-1; dx <= x+1; dx++){
                if(dx>=0 && dx<=max_x && dy>=0 && dy<=max_y && grid[dy][dx]==='.' && can_be_worked_out(dx, dy, grid)){
                    queue.enqueue([dx,dy])
                }
            }
        }
    }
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


