part 1:
```
"roygbv"£'rpvƛɦ¥fF›¥dᐵ$tF›}∑
"roygbv"#                    :store the string "roygbv" to the register
         'rp                 :prepend "r" to the input (this is where the robot starts)
            v                :create sliding windows of size 2 (e.g. each neigbouring pair)
             ƛ             } :wap over each pair
               ¥f            :convert the "roygbv" string to a list
              ɦ  F           :get the index of the first item in the pair in "roygbv"
                  ›          :increment the index value
                   ¥dᐵ       :duplicate "roygbv" onto itself and remove the first <index + 1> chars
                      $t     :put the original pair to the top of the stack and get the last item
                        F›   :Get it's index in the expaned (and shrunk) string and increment
                           ∑ :Sum up all the values
```
part 2:
```
L6×5- :Count the input size, multiply by 6 and subtract 5
```