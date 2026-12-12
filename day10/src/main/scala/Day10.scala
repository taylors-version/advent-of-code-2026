import scala.collection.mutable
import scala.util.boundary
import scala.util.boundary.break

object Day10:

  case class Point(x: Int, y: Int):
    override def equals(other: Any): Boolean = other match{
      case point: Point =>
        this.x==point.x && this.y==point.y
    }
    override def hashCode(): Int = x.hashCode + 41 * y.hashCode
    def neighbours: Seq[Point] = {
      Seq(Point(x-1, y), Point(x+1, y), Point(x,y-1), Point(x,y+1))
    }
    def +(other: Point): Point = {
      Point(x+other.x, y+other.y)
    }

  case class Robot(position: Point, path: Set[Point]):
    override def equals(other: Any): Boolean = other match {
      case robot: Robot =>
        this.position == robot.position// && (this.path == robot.path)
      case _ => false
    }
    override def hashCode(): Int = position.hashCode//(path.hashCode + position.hashCode).hashCode()

  case class Maze(robots: List[Robot], shelters: Seq[Point], walls: Seq[Point], moves: Int = 0):
    override def equals(other: Any): Boolean = other match {
      case maze: Maze =>
        this.robots.sorted(RobotOrdering) == maze.robots.sorted(RobotOrdering)
      case _ => false
    }
    override def hashCode(): Int = robots.sorted(RobotOrdering).hashCode
    def isGoal: Boolean = {
      robots.forall(b => shelters.contains(b.position))
    }
    def next: Seq[Maze] = {
      val (robot, i) = robots.zipWithIndex.find((r,i) => !shelters.contains(r.position)).get
      val newBots = robots.filter(a => !a.equals(robot))
      robot.position.neighbours
        .filterNot(p => walls.contains(p) || robot.path.contains(p))
        .map(n => {
          Maze(Robot(n, robot.path+n)+:newBots, shelters, walls, moves+1)
        })
    }
    def nextSimultaneous: Seq[Maze] = {
      val options = Seq[Point](Point(-1, 0), Point(1, 0), Point(0,-1), Point(0,1))
      options.map(o => {
        val newBots = robots.map(r => {
          if(walls.contains(r.position+o)) then r else Robot(r.position+o, r.path+(r.position+o))
        })
        Maze(newBots, shelters, walls, moves+1)
      }).filterNot(n => n.robots == robots)
    }

  private object MazeOrderingByRobot extends Ordering[Maze] {
    def compare(a: Maze, b: Maze): Int = {
      boundary:
        a.robots.zipWithIndex.foreach((r,i) => {
          if(r.path.size != b.robots.apply(i).path.size){
            break(b.robots.apply(i).path.size compare r.path.size)
          }
        })
      0
    }
  }
  private object MazeOrderingByMovesAndManhattan extends Ordering[Maze] {
    def compare(a: Maze, b: Maze): Int = {
      val bMax = b.robots.sorted(RobotOrdering).zip(b.shelters.sorted(PointOrdering)).map((r,s) => {
        manhattan(r.position, s)
      }).max
      val aMax = a.robots.sorted(RobotOrdering).zip(a.shelters.sorted(PointOrdering)).map((r,s) => {
        manhattan(r.position, s)
      }).max
      bMax+b.moves compare aMax + a.moves
    }
  }
  private object PointOrdering extends Ordering[Point] {
    def compare(a: Point, b: Point): Int = if (a.x==b.x) a.y compare b.y else a.x compare b.x
  }
  private object RobotOrdering extends Ordering[Robot] {
    def compare(a: Robot, b: Robot): Int = PointOrdering.compare(a.position, b.position)
  }
  private def manhattan(a: Point, b: Point): Int = {
    Math.abs(a.x-b.x) + Math.abs(a.y-b.y)
  }

  private def createMaze(maze: Seq[String]): Maze = {
    var robots: List[Robot] = List[Robot]()
    var shelters: Seq[Point] = Seq[Point]()
    var walls: Seq[Point] = Seq[Point]()

    maze.zipWithIndex.foreach((l, y ) => {
      l.zipWithIndex.foreach((c,x) => {
        if (c == '#'){
          walls = walls:+Point(x,y)
        }else if(c == '@'){
          robots =robots:+ Robot(Point(x,y), Set(Point(x,y)))
        }else if(c == 'S'){
          shelters = shelters:+ Point(x,y)
        }
      })
    })
    Maze(robots, shelters, walls)
  }

  private def dijkstra(startMaze: Maze): Maze = {
    val unvisited = mutable.PriorityQueue[Maze]()(MazeOrderingByRobot)
    val visited = mutable.HashSet[Maze]()
    unvisited.enqueue(startMaze)

    while(unvisited.nonEmpty){
      val current = unvisited.dequeue()
      visited.add(current)
      if(current.isGoal){
        return current
      }else{
        val next = current.next
        next.foreach{ n =>
          if !visited.contains(n) then {
            visited.add(n)
            unvisited.enqueue(n)
          }
        }
      }
    }
    startMaze.copy(moves = Int.MaxValue)
  }

  private def dijkstraSimultaneous(startMaze: Maze): Maze = {
    val unvisited = mutable.PriorityQueue[Maze]()(MazeOrderingByMovesAndManhattan)
    val visited = mutable.HashSet[Maze]()
    unvisited.enqueue(startMaze)
    var i = 0
    while (unvisited.nonEmpty) {
      i = i+1
      val current = unvisited.dequeue()
      visited.add(current)
      if (current.isGoal) {
        return current
      } else {
        val next = current.nextSimultaneous
        next.foreach { n =>
          if !visited.contains(n) then {
            //visited.add(n)
            unvisited.enqueue(n)
          }
        }
      }
    }
    startMaze.copy(moves = Int.MaxValue)
  }

  private def printRobots(maze: Maze): Unit ={
    maze.robots.foreach(r => {
      print(r.position)
      print(",")
    })
    println("")
  }

  def part1(input: String): Long = {
    val mazes = input.split("\\n\\n").toSeq.map(m => createMaze(m.linesIterator.toSeq))
    mazes.foldLeft(1L)((a,b) => a * dijkstra(b).moves)
  }

  def part2(input: String): Long = {
    val mazes = input.split("\\n\\n").toSeq.map(m => createMaze(m.linesIterator.toSeq))
    mazes.foldLeft(1L)((a, b) => a * dijkstraSimultaneous(b).moves)
  }

  def main(args: Array[String]): Unit = {
    val input = io.Source.fromResource("input.txt").mkString

    println("part1: " + part1(input))
    println("part2: " + part2(input))
  }


