use std::collections::HashSet;
use std::fs;
use regex::Regex;
use itertools::{repeat_n, Itertools};

fn main() {
    let contents = fs::read_to_string("resources/input.txt")
        .expect("Unable to read file");
    let part1 = part_1(contents);
    println!("part 1: {part1}");
}

pub fn part_1(input: String) -> i32{
    let mut uniques = HashSet::new();
    uniques.insert(0); //0 button presses

    Regex::new(r"[\[\]\s]*").unwrap().split(&*input);
    let buttons: Vec<String> = Regex::new(r"[\[\]\s]+")
        .unwrap()
        .split(&*input)
        .map(|x| x.to_string()).filter(|s| !s.is_empty())
        .collect();


    let combos: Vec<Vec<String>> = (1..=3)
        .flat_map(|k| repeat_n(buttons.iter().cloned(), k).multi_cartesian_product())
        .collect();

    for combo in combos{
        uniques.insert(run_sequence(combo));
    }

    let mut result = 0;

    for val in uniques{
        result+=val;
    }
    return result;
}

fn run_sequence(sequence: Vec<String>) -> i32{
    let mut result = 0;

    for button in sequence{
        if button.len() == 1{
            result = append(result, button.parse().unwrap());
        }else if button.as_bytes()[0] as char == '*'{
            let multiplier = button.as_bytes()[1] as char;
            result = mul(result, multiplier.to_string().parse().unwrap());
        }else if button.as_bytes()[0] as char == '/'{
            let multiplier = button.as_bytes()[1] as char;
            result = div(result, multiplier.to_string().parse().unwrap());
        }else if button.as_bytes()[1] as char == '-'{
            let a = button.as_bytes()[0] as char;
            let b = button.as_bytes()[3] as char;
            result = rep(result, a.to_string().parse().unwrap(), b.to_string().parse().unwrap());
        }else if button.as_bytes()[0] as char == 'o' {
            result = oct(result);
        }else{
            result = bksp(result);
        }

    }

    return result;
}

fn append(value: i32, adding: i32) -> i32{
    if value == 0{
        return adding;
    }
    return value * 10 + adding;
}

fn mul(value: i32, multiplier: i32) -> i32{
    return value * multiplier;
}

fn div(value: i32, divisor: i32) -> i32{
    if value == 0{
        return 0;
    }
    return value / divisor;
}

fn rep(value: i32, a: char, b: char) -> i32{
    let s: String = value.to_string();
    let replaced = s.replace(a, &*b.to_string());
    return replaced.parse().unwrap();
}

fn oct(value: i32) -> i32{
    let octal = format!("{:o}", value);
    return octal.parse().unwrap();
}

fn bksp(value: i32) -> i32{
    if value < 10{
        return 0;
    }
    return value / 10;
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_part_1() {
        let input: String = String::from("[9] [*9] [/2] [1->9] [oct] [bksp]");
        let result = part_1(input);
        assert_eq!(result, 4268);
    }

    #[test]
    fn test_append(){
        let result = append(0, 7);
        assert_eq!(result, 7);
        let result = append(5,3);
        assert_eq!(result, 53);
    }

    #[test]
    fn test_div(){
        let result = div(118, 7);
        assert_eq!(result, 16);
        let result = div(16,7);
        assert_eq!(result, 2);
    }

    #[test]
    fn test_rep(){
        let result = rep(118, '1', '2',);
        assert_eq!(result, 228);
    }

    #[test]
    fn test_oct(){
        let result = oct(123);
        assert_eq!(result, 173);
        let result = oct(173);
        assert_eq!(result, 255)
    }

    #[test]
    fn test_bksp(){
        let result = bksp(26);
        assert_eq!(result, 2);
        let result = bksp(2);
        assert_eq!(result, 0);
        let result = bksp(0);
        assert_eq!(result, 0);
    }

    #[test]
    fn test_run_sequence() {
        let sequence = vec![String::from("9"), String::from("*9")];
        let result = run_sequence(sequence);
        assert_eq!(result, 81);
    }
}