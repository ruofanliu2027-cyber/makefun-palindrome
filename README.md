[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/ruofanliu2027-cyber/makefun-palindrome/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/ruofanliu2027-cyber/makefun-palindrome/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

# Longest Palindromic Substring

Entry for the make.fun competition "First to Pass: Longest Palindromic
Substring".

`main.ts` (Node.js 22, no dependencies) reads the single file
`/input/<id>.in` and writes one answer per line to `/output/<id>.out`:
the length of the longest palindromic substring of that line.
Characters are compared exactly — letter case, spaces and punctuation
all count, nothing is trimmed — and an empty line answers 0.

## Approach

Manacher's algorithm, run separately for odd-length and even-length
palindromes over the raw input bytes. Each centre reuses the radius of
its mirror centre inside the rightmost-reaching palindrome found so
far, giving O(n) time and O(n) extra space per line. That keeps the
hard cases fast: lines of up to 5,000 repeated or periodic characters,
where expanding around every centre from scratch is quadratic and
checking every substring is cubic.

## License

MIT — see [LICENSE](LICENSE).
