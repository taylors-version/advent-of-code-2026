using Xunit;
using Day04;

namespace Day04.Tests
{
    public class Day04Part1
    {
        [Fact]
        public void TestSomeSingleChars()
        {
            var solver = new Solver();
            List<String> question = ["?"];
            Assert.Equal(1, solver.Part1(question));
            question = ["r"];
            Assert.Equal(1, solver.Part1(question));
        }

        [Fact]
        public void TestTwoChars()
        {
            var solver = new Solver();
            List<String> question = ["??"];
            Assert.Equal(1, solver.Part1(question));
            question = ["rb"];
            Assert.Equal(2, solver.Part1(question));
        }


        [Fact]
        public void Part2TestIs16()
        {
            var solver = new Solver();
            List<String> question = ["rro??","?g","?g???","??r?????","??g?","??","yy?v?o","???v","b?g??","?y??v?or","????r?o","??","?????","?r??v?r"];
            Assert.Equal(16, solver.Part2(question));
        }
        
    }
}