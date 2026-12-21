// Longest palindromic substring length for each input line.
//
// Reads the single file in /input (<id>.in) and writes one answer per
// line to /output/<id>.out. Characters are compared exactly: case,
// spaces and punctuation all count, and nothing is trimmed. An empty
// line answers 0. The file ends with LF; the empty piece after that
// final LF is not a line, while interior empty lines are.
//
// Algorithm: Manacher's algorithm, run separately for odd-length and
// even-length palindromes. For each centre it reuses the radius of
// the mirror centre inside the rightmost-reaching palindrome found so
// far, so each character is compared only a constant number of times
// and a line of length n costs O(n) time and O(n) extra space. This
// stays fast on the worst cases for naive centre expansion, such as
// thousands of repetitions of one character or a periodic pattern,
// where almost every centre has a huge radius.

import { chmodSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One scratch radius buffer reused for every line and both passes,
// grown only when a longer line than any seen so far arrives. With up
// to 20,000 lines this avoids two fresh typed-array allocations (and
// the garbage they leave) per line.
let radiusScratch = new Int32Array(0);

// Length of the longest palindromic substring of bytes[start..end).
function longestPalindrome(bytes, start, end) {
  const n = end - start;
  if (n <= 1) return n;
  let best = 1;
  if (radiusScratch.length < n) radiusScratch = new Int32Array(n);

  // Odd lengths: radius[i] = number of palindromes centred at i, so
  // the longest odd palindrome centred there has length 2*radius-1.
  const odd = radiusScratch;
  let left = 0;
  let right = -1; // current rightmost palindrome spans [left, right]
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(odd[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      bytes[start + i - k] === bytes[start + i + k]
    ) {
      k++;
    }
    odd[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }

  // A whole-line palindrome cannot be beaten; skip the even pass.
  // (Only an odd-length line can reach this in the odd pass.)
  if (best === n) return best;

  // Even lengths: radius[i] = length/2 of the longest palindrome
  // centred between i-1 and i, i.e. spanning [i-radius, i+radius).
  // The odd radii are no longer needed, so reuse the same buffer.
  const even = radiusScratch;
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(even[left + right - i + 1], right - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      bytes[start + i - k - 1] === bytes[start + i + k]
    ) {
      k++;
    }
    even[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

function main() {
  const inputDir = "/input";
  const outputDir = "/output";
  const entries = readdirSync(inputDir);
  const inputName = entries.find((name) => name.endsWith(".in")) ?? entries[0];
  const id = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;

  const data = readFileSync(join(inputDir, inputName));

  // Split into lines at LF (byte 10). Every line ends with LF, so a
  // trailing LF produces no extra line; interior empty lines count.
  const answers = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      answers.push(longestPalindrome(data, lineStart, i));
      lineStart = i + 1;
    }
  }
  if (lineStart < data.length) {
    // Defensive: a final line without its LF still counts as a line.
    answers.push(longestPalindrome(data, lineStart, data.length));
  }

  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, id + ".out");
  writeFileSync(outputPath, answers.join("\n") + (answers.length ? "\n" : ""), {
    mode: 0o644,
  });
  chmodSync(outputPath, 0o644);
}

main();
