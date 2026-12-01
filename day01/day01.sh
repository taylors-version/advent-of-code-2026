#!/bin/zsh

FILE_NAME="input.txt"
if [ -n "$1" ]
then
  FILE_NAME=$1
fi

COUNTS=`sort $FILE_NAME | uniq -c | sort -r`
i=0
TOTAL=1
while IFS=' ' read -r COUNT; do
  VAL=$(echo $COUNT | cut -d' ' -f2)
  TOTAL=$(($TOTAL * $VAL))
  i=$(($i + 1))
  if [ $i -eq 3 ]; then
    break
  fi
done <<< "$COUNTS"
echo "part 1: "$TOTAL

##Code duplication needs tidying up
COUNTS=`sort $FILE_NAME | uniq -c | sort`
i=0
TOTAL=1
while IFS=' ' read -r COUNT; do
  VAL=$(echo $COUNT | cut -d' ' -f2)
  TOTAL=$(($TOTAL * $VAL))
  i=$(($i + 1))
  if [ $i -eq 3 ]; then
    break
  fi
done <<< "$COUNTS"
echo "part 1: "$TOTAL