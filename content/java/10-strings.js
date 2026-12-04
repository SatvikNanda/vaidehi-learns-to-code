addChapter('java', String.raw`
@ strings | Intermediate | 🧵 | Strings and StringBuilder | Work with text confidently
## Strings are objects
:::array String s = "JAVA"
J, A, V, A
:::

:::code
String s = "Programming";
System.out.println(s.length());
System.out.println(s.charAt(0));
System.out.println(s.substring(0, 4));
System.out.println(s.substring(7));
System.out.println(s.indexOf('g'));
System.out.println(s.toUpperCase());
===
11
P
Prog
ming
3
PROGRAMMING
:::

{{substring(a, b)}} includes index a and **excludes** b.

## More methods
:::code
String s = "  Hello World  ";
System.out.println(s.trim());
System.out.println(s.contains("World"));
System.out.println(s.trim().startsWith("He"));
System.out.println(s.replace("World", "Java").trim());
System.out.println("a,b,c".split(",").length);
System.out.println(String.join("-", "2026", "08", "12"));
System.out.println("Apple".equalsIgnoreCase("apple"));
System.out.println("apple".compareTo("banana") < 0);
===
Hello World
true
true
Hello Java
3
2026-08-12
true
true
:::

## Immutable
A String never changes. Methods return a **new** one.

:::code
String s = "hello";
s.toUpperCase();
System.out.println(s);
s = s.toUpperCase();
System.out.println(s);
===
hello
HELLO
:::

## StringBuilder: for heavy editing
:::analogy
A String is writing in pen: any change needs a new sheet. A {{StringBuilder}} is a whiteboard.
:::

:::code
StringBuilder sb = new StringBuilder("Cat");
sb.append(" and Dog");
sb.insert(0, "A ");
System.out.println(sb);
System.out.println(sb.reverse());
===
A Cat and Dog
goD dna taC A
:::

## Looping over characters
:::code
String word = "education";
int vowels = 0;
for (char c : word.toCharArray()) {
    if ("aeiou".indexOf(c) >= 0) vowels++;
}
System.out.println(vowels);
===
5
:::

## Character arithmetic
:::code
char c = 'a';
System.out.println(c - 'a');
System.out.println((char) (c + 2));
System.out.println(Character.isDigit('7'));
System.out.println(Character.toUpperCase('q'));
===
0
c
true
Q
:::

## A secret code: Caesar cipher
:::code
StringBuilder out = new StringBuilder();
for (char c : "abcxyz".toCharArray()) {
    out.append((char) ('a' + (c - 'a' + 3) % 26));
}
System.out.println(out);
===
defabc
:::

:::real
Usernames, search, chat messages, validating emails and (much stronger) encryption.
:::

:::riddle
Decode this: {{"dpef"}}, each letter was shifted forward by one.
===
**code**
:::

:::challenge Palindrome
Check whether "madam" is a palindrome.
===
Reverse it with StringBuilder and compare with equals.
===
String w = "madam";
String r = new StringBuilder(w).reverse().toString();
System.out.println(w.equals(r));
:::
@quiz
Q> What is the output?
| System.out.println("Java".length());
+ 4
- 3
- 5
- Java
! Four characters.
Q> What is the output?
| System.out.println("Java".charAt(2));
+ v
- a
- J
- 2
! Index 2.
Q> What is the output?
| System.out.println("computer".substring(3, 6));
+ put
- mpu
- pute
- mput
! Indexes 3, 4, 5.
Q> What is the output?
| String s = "abc";
| s.concat("def");
| System.out.println(s);
+ abc
- abcdef
- def
- Error
! The result was not stored.
Q Why use StringBuilder in a loop?
+ It avoids creating many temporary Strings
- It makes text colourful
- Strings cannot be used in loops
- It sorts the characters
! It is mutable and efficient.
Q> What is the output?
| StringBuilder sb = new StringBuilder("ab");
| sb.append("c").reverse();
| System.out.println(sb);
+ cba
- abc
- bac
- ab
! Append then reverse the same object.
Q> What is the output?
| System.out.println("banana".indexOf("na"));
+ 2
- 4
- 1
- -1
! The first occurrence starts at index 2.
Q> What is the output?
| System.out.println("Hi".equals("hi") + " " + "Hi".equalsIgnoreCase("hi"));
+ false true
- true true
- false false
- true false
! equals is case sensitive.
Q> What is the output?
| System.out.println((char) ('A' + 3));
+ D
- 68
- C
- A3
! Three letters after A.
Q What is the length property syntax for a String?
+ s.length()
- s.length
- s.size
- len(s)
! Strings use a method; arrays use a field.
`);
