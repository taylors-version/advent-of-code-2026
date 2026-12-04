using System.Data;
using System.IO.Pipelines;
using System.Text.RegularExpressions;

namespace Day04;

public class Solver
{
    readonly List<String> colours = ["r", "o", "y", "g", "b", "v"];
    
    public long Part1(List<String> input)
    {
        long result = 0;
        Dictionary<String, Boolean> receipts = [];
        input.ForEach(c => {
            result += GetShortest(c);
            });

        return result;
    }

    public long Part2(List<String> input)
    {
        String receipt = String.Join("", input);
        return GetShortest(receipt);
    }

    public long GetShortest(String receipt)
    {
        for (int length = 1; length < receipt.Length; length++)
        {
            List<Char> possible = [];
            for(int i = 0; i < length; i++)
            {
                possible.Add('?');
            }

            Boolean works = true;

            for (int i = 0; i < receipt.Length; i++)
            {
                int possibleIndex = i % length;
                char possibleChar = possible[possibleIndex];
                char receiptChar = receipt[i];

                if(possibleChar == '?' && receiptChar != '?')
                {
                    possible[possibleIndex] = receiptChar;
                }else if(receiptChar != '?' && possibleChar != receiptChar)
                {
                    works = false;
                    break;
                }
            }
            if (works) {
                return length;
            }
        }
        return receipt.Length;
    }
}
