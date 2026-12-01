#!/bin/zsh

FILE_NAME="input.txt"
if [ -n "$1" ]
then
  FILE_NAME=$1
fi

COUNTS=`sort $FILE_NAME | uniq -c`
COUNTS_MAX=( $(echo $COUNTS | sort -r) )
COUNTS_MIN=( $(echo $COUNTS | sort) )

TOTAL_MAX=1
TOTAL_MIN=1
for i in {1..3}; do
  index=$(($i * 2))
  TOTAL_MAX=$(($TOTAL_MAX * $COUNTS_MAX[index]))
  TOTAL_MIN=$(($TOTAL_MIN * $COUNTS_MIN[index]))
done
echo "part 1: "$TOTAL_MAX
echo "part 2: "$TOTAL_MIN