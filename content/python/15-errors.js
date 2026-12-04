addChapter('python', String.raw`
@ errors | Intermediate | 🛟 | Errors, Exceptions and Debugging | Handle surprises without crashing
## Three kinds of mistakes
:::cards
✏️ | Syntax error | Broken grammar. The program does not even start.
💥 | Runtime error | Crashes while running, for example dividing by zero.
🤔 | Logic error | Runs happily, gives the wrong answer. The sneakiest!
:::

## Common exceptions
| Exception | Cause |
| {{ZeroDivisionError}} | dividing by zero |
| {{ValueError}} | right type, bad value: {{int("x")}} |
| {{TypeError}} | wrong type: {{"a" + 1}} |
| {{NameError}} | unknown name |
| {{IndexError}} | list index out of range |
| {{KeyError}} | missing dictionary key |
| {{FileNotFoundError}} | file does not exist |

## try and except
:::analogy A safety net
An acrobat still tries the jump. The net catches a fall so the show can continue.
:::

:::code
try:
    print(10 / 0)
except ZeroDivisionError:
    print("You cannot divide by zero")
print("Program continues")
===
You cannot divide by zero
Program continues
:::

## else and finally
:::code
def convert(text):
    try:
        n = int(text)
    except ValueError as e:
        print("Bad input:", text)
    else:
        print("Number:", n)
    finally:
        print("done")

convert("5")
convert("five")
===
Number: 5
done
Bad input: five
done
:::

- {{else}} runs when **no** exception happened.
- {{finally}} runs **always**.

## Raising your own errors
:::code
class LowBalanceError(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise LowBalanceError("Not enough money")
    return balance - amount

try:
    withdraw(100, 500)
except LowBalanceError as e:
    print(e)
===
Not enough money
:::

:::warn
Avoid a bare {{except:}} that swallows everything. Catch the specific error you expect, otherwise real bugs stay hidden.
:::

## Reading a traceback
Read it **from the bottom**: the last line names the error, the lines above show where it happened.

## Debugging like a detective
1. Reproduce the problem with the smallest input.
2. Read the error message slowly.
3. Print the variables just before the failing line.
4. Change **one** thing at a time.
5. Try the VS Code debugger: set a breakpoint and step through.

:::real
An app that says "No internet, please retry" instead of closing is handling an exception.
:::

:::riddle
A program calculates the average as {{a + b / 2}}. No error appears. What kind of bug is it?
===
A **logic error**. It should be {{(a + b) / 2}}.
:::

:::challenge Safe average
Write average(nums) that returns 0 for an empty list instead of crashing.
===
Catch ZeroDivisionError.
===
def average(nums):
    try:
        return sum(nums) / len(nums)
    except ZeroDivisionError:
        return 0

print(average([2, 4]), average([]))
:::
@quiz
Q Which block holds code that might fail?
+ try
- except
- finally
- raise
! Risky code goes inside try.
Q> What is the output?
| try:
|     print(1 / 0)
| except ZeroDivisionError:
|     print("oops")
+ oops
- 0
- 1
- Nothing
! The exception is caught.
Q> What is the output?
| try:
|     print("a")
| except Exception:
|     print("b")
| else:
|     print("c")
| finally:
|     print("d")
+ a\nc\nd
- a\nb\nd
- a\nd
- a\nc
! No error: else runs, then finally.
Q Which exception does int("hello") raise?
+ ValueError
- TypeError
- NameError
- KeyError
! The value cannot be converted.
Q Which exception does "5" + 5 raise?
+ TypeError
- ValueError
- SyntaxError
- IndexError
! Strings and integers cannot be added.
Q When does finally run?
+ Always, whether or not an error occurred
- Only after an error
- Only when there is no error
- Never
! It is used for clean-up.
Q Which keyword creates an exception on purpose?
+ raise
- throw
- error
- except
! Python uses raise; Java uses throw.
Q A program runs but prints the wrong total. This is a
+ logic error
- syntax error
- runtime crash
- import error
! The code is valid but the thinking is wrong.
Q> What is the output?
| try:
|     x = [1, 2]
|     print(x[5])
| except KeyError:
|     print("key")
| except IndexError:
|     print("index")
+ index
- key
- 5
- Nothing
! The matching except block handles it.
Q Where do you look first in a traceback?
+ The last line
- The first word of the file
- The file size
- The line numbers only
! The last line states the error type and message.
`);
