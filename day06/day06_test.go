package main

import (
    "testing"
)


func TestHelloName(t *testing.T) {
	input := `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`
    expected := 6
    actual,_ := part1(input)
    if expected!=actual {
        t.Errorf(`part1 fail`);
    }
}

