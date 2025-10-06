window.addEventListener("DOMContentLoaded", () => {
  let score = 0;
  let current = 0;
  const story = document.getElementById("story");
  const question = document.getElementById("question");
  const codeBox = document.getElementById("code");
  const runBtn = document.getElementById("run");
  const teachBtn = document.getElementById("teach");
  const compareBtn = document.getElementById("compare");
  const answerBtn = document.getElementById("answer");
  const output = document.getElementById("output");
  const feedback = document.getElementById("feedback");
  const scoreBox = document.getElementById("score");

  const problems = [
    {
      story:
        "🧙‍♂️ Old Wizard: 'Count the letters, young coder… but dare not touch .length!'",
      question:
        "Find the length of the word 'loopmaster' without using .length.",
      test: () => {
        const str = "loopmaster";
        let count = 0;
        for (let ch of str) count++;
        return count === 10;
      },
      hint: "Use a loop to count each character manually.",
      answer: `let str = "loopmaster";
let count = 0;
for (let ch of str) {
  count++;
}
console.log(count);`,
    },
    {
      story: "🐍 Sneaky Snake: 'Reverse my name if you dare!'",
      question: "Reverse 'javascript' without using built-in reverse methods.",
      test: () => {
        const str = "javascript";
        let rev = "";
        for (let i = str.length - 1; i >= 0; i--) rev += str[i];
        return rev === "tpircsavaj";
      },
      hint: "Start from the end of the string and add each letter to a new one.",
      answer: `let str = "javascript";
let rev = "";
for (let i = str.length - 1; i >= 0; i--) {
  rev += str[i];
}
console.log(rev);`,
    },
    {
      story: "🍕 Pizza Chef: 'Count the toppings before you eat them!'",
      question:
        "Count the number of items in ['cheese','olives','mushroom'] without using .length.",
      test: () => {
        const arr = ["cheese", "olives", "mushroom"];
        let count = 0;
        for (let item of arr) count++;
        return count === 3;
      },
      hint: "Use for...of to loop through the array and count.",
      answer: `let arr = ['cheese','olives','mushroom'];
let count = 0;
for (let item of arr) {
  count++;
}
console.log(count);`,
    },
    {
      story: "💎 Gem Collector: 'Double your treasures, double your fun!'",
      question: "Given [2,4,6,8], create a new array with each value doubled.",
      test: () => {
        const arr = [2, 4, 6, 8];
        let result = [];
        for (let n of arr) result.push(n * 2);
        return JSON.stringify(result) === JSON.stringify([4, 8, 12, 16]);
      },
      hint: "Create an empty array, loop, and push doubled values.",
      answer: `let arr = [2,4,6,8];
let result = [];
for (let n of arr) {
  result.push(n * 2);
}
console.log(result);`,
    },
    {
      story: "🪙 Banker Bob: 'Add your coins wisely!'",
      question: "Sum all numbers in [5,10,25,50].",
      test: () => {
        const arr = [5, 10, 25, 50];
        let sum = 0;
        for (let n of arr) sum += n;
        return sum === 90;
      },
      hint: "Use a loop to keep adding each coin.",
      answer: `let arr = [5,10,25,50];
let sum = 0;
for (let n of arr) {
  sum += n;
}
console.log(sum);`,
    },
    {
      story: "🧱 Brick Master: 'Join my blocks with dashes!'",
      question: "Given 'loop', create 'l-o-o-p' using a loop.",
      test: () => {
        const str = "loop";
        let out = "";
        for (let i = 0; i < str.length; i++) {
          out += str[i];
          if (i < str.length - 1) out += "-";
        }
        return out === "l-o-o-p";
      },
      hint: "Add '-' between letters, but not after the last one.",
      answer: `let str = "loop";
let result = "";
for (let i = 0; i < str.length; i++) {
  result += str[i];
  if (i < str.length - 1) result += "-";
}
console.log(result);`,
    },
    {
      story: "🕵️‍♂️ Detective Key: 'Count my secrets!'",
      question:
        "Count number of keys in {name:'JS',type:'language',level:'fun'}.",
      test: () => {
        const obj = { name: "JS", type: "language", level: "fun" };
        let count = 0;
        for (let key in obj) count++;
        return count === 3;
      },
      hint: "Use for...in to loop through object keys.",
      answer: `let obj = {name:'JS',type:'language',level:'fun'};
let count = 0;
for (let key in obj) {
  count++;
}
console.log(count);`,
    },
    {
      story: "🚗 Racer Rick: 'Boost all my cars by +5 speed!'",
      question:
        "Increase every number in [10,20,30] by 5 and store it in a new array.",
      test: () => {
        const arr = [10, 20, 30];
        let result = [];
        for (let n of arr) result.push(n + 5);
        return JSON.stringify(result) === JSON.stringify([15, 25, 35]);
      },
      hint: "Loop through the array and push n+5 to new array.",
      answer: `let arr = [10,20,30];
let result = [];
for (let n of arr) {
  result.push(n + 5);
}
console.log(result);`,
    },
    {
      story: "🧠 Thinker: 'Count the vowels, my friend!'",
      question: "Count the vowels in the word 'developer'.",
      test: () => {
        const str = "developer";
        const vowels = "aeiou";
        let count = 0;
        for (let ch of str) if (vowels.includes(ch)) count++;
        return count === 4;
      },
      hint: "Check each character using includes().",
      answer: `let str = "developer";
let vowels = "aeiou";
let count = 0;
for (let ch of str) {
  if (vowels.includes(ch)) count++;
}
console.log(count);`,
    },
    {
      story: "🔥 Countdown Captain: 'Blast off in reverse!'",
      question: "Create a loop that counts down from 5 to 1.",
      test: () => {
        let arr = [];
        for (let i = 5; i >= 1; i--) arr.push(i);
        return JSON.stringify(arr) === JSON.stringify([5, 4, 3, 2, 1]);
      },
      hint: "Start from 5 and decrement until 1.",
      answer: `let result = [];
for (let i = 5; i >= 1; i--) {
  result.push(i);
}
console.log(result);`,
    },
    {
      story: "🐇 Bunny Loop: 'Hop from 1 to 5 using while!'",
      question: "Use a while loop to count from 1 to 5.",
      test: () => {
        let result = [];
        let i = 1;
        while (i <= 5) {
          result.push(i);
          i++;
        }
        return JSON.stringify(result) === JSON.stringify([1, 2, 3, 4, 5]);
      },
      hint: "Start i=1 and increment until 5.",
      answer: `let i = 1;
let result = [];
while (i <= 5) {
  result.push(i);
  i++;
}
console.log(result);`,
    },
    {
      story: "🎯 Loop Knight: 'Show me only even victories!'",
      question: "Sum all even numbers between 1 and 10.",
      test: () => {
        let sum = 0;
        for (let i = 1; i <= 10; i++) if (i % 2 === 0) sum += i;
        return sum === 30;
      },
      hint: "Check if i % 2 === 0 before adding.",
      answer: `let sum = 0;
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) sum += i;
}
console.log(sum);`,
    },
    {
      story: "💤 Sleepy Doer: 'I’ll do it at least once!'",
      question: "Print 1 to 3 using do...while loop.",
      test: () => {
        let out = [];
        let i = 1;
        do {
          out.push(i);
          i++;
        } while (i <= 3);
        return JSON.stringify(out) === JSON.stringify([1, 2, 3]);
      },
      hint: "Remember: do...while runs once even if false.",
      answer: `let i = 1;
do {
  console.log(i);
  i++;
} while (i <= 3);`,
    },
    {
      story: "🧊 Ice Coder: 'Find the biggest crystal!'",
      question: "Find the maximum in [2,7,1,9,4].",
      test: () => {
        const arr = [2, 7, 1, 9, 4];
        let max = arr[0];
        for (let n of arr) if (n > max) max = n;
        return max === 9;
      },
      hint: "Assume first element is max and compare others.",
      answer: `let arr = [2,7,1,9,4];
let max = arr[0];
for (let n of arr) {
  if (n > max) max = n;
}
console.log(max);`,
    },
    {
      story: "🧮 Accountant: 'Let’s total these values!'",
      question: "Sum all values in {a:1,b:2,c:3}.",
      test: () => {
        const obj = { a: 1, b: 2, c: 3 };
        let sum = 0;
        for (let k in obj) sum += obj[k];
        return sum === 6;
      },
      hint: "Use for...in to access each value.",
      answer: `let obj = {a:1,b:2,c:3};
let sum = 0;
for (let k in obj) {
  sum += obj[k];
}
console.log(sum);`,
    },
    {
      story: "📚 Bookworm: 'Count all letters in my words!'",
      question: "Find total number of letters in ['js','is','fun'].",
      test: () => {
        const arr = ["js", "is", "fun"];
        let total = 0;
        for (let word of arr) {
          for (let ch of word) total++;
        }
        return total === 7;
      },
      hint: "Use nested loops — one for words, one for letters.",
      answer: `let arr = ['js','is','fun'];
let total = 0;
for (let word of arr) {
  for (let ch of word) {
    total++;
  }
}
console.log(total);`,
    },
    {
      story: "🦴 Doggo: 'Find only my big bones!'",
      question: "Count how many values >10 in {x:5,y:10,z:15,w:20}.",
      test: () => {
        const obj = { x: 5, y: 10, z: 15, w: 20 };
        let count = 0;
        for (let k in obj) if (obj[k] > 10) count++;
        return count === 2;
      },
      hint: "Loop through values and check if greater than 10.",
      answer: `let obj = {x:5,y:10,z:15,w:20};
let count = 0;
for (let k in obj) {
  if (obj[k] > 10) count++;
}
console.log(count);`,
    },
    {
      story: "🐸 Froggy Jumper: 'Skip number 3!'",
      question: "Loop 1–5 but skip 3. Print others.",
      test: () => {
        let out = [];
        for (let i = 1; i <= 5; i++) {
          if (i === 3) continue;
          out.push(i);
        }
        return JSON.stringify(out) === JSON.stringify([1, 2, 4, 5]);
      },
      hint: "Use continue to skip certain iterations.",
      answer: `for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}`,
    },
    {
      story: "🎲 Dice Coder: 'Multiply index with element!'",
      question: "Multiply each number in [1,2,3] with its index.",
      test: () => {
        const arr = [1, 2, 3];
        let result = [];
        for (let i = 0; i < arr.length; i++) result.push(arr[i] * i);
        return JSON.stringify(result) === JSON.stringify([0, 2, 6]);
      },
      hint: "Use classic for loop to get both index and element.",
      answer: `let arr = [1,2,3];
let result = [];
for (let i = 0; i < arr.length; i++) {
  result.push(arr[i] * i);
}
console.log(result);`,
    },
    {
      story: "📦 Packer: 'Flatten my boxes!'",
      question: "Flatten [[1,2],[3,4]] into [1,2,3,4].",
      test: () => {
        const arr = [
          [1, 2],
          [3, 4],
        ];
        let flat = [];
        for (let sub of arr) for (let num of sub) flat.push(num);
        return JSON.stringify(flat) === JSON.stringify([1, 2, 3, 4]);
      },
      hint: "Use nested loops to go through subarrays.",
      answer: `let arr = [[1,2],[3,4]];
let result = [];
for (let sub of arr) {
  for (let n of sub) {
    result.push(n);
  }
}
console.log(result);`,
    },
    {
      story: "🧁 Baker: 'Make it loud!'",
      question: "Convert ['cake','pie'] to uppercase.",
      test: () => {
        const arr = ["cake", "pie"];
        let result = [];
        for (let word of arr) result.push(word.toUpperCase());
        return JSON.stringify(result) === JSON.stringify(["CAKE", "PIE"]);
      },
      hint: "Use .toUpperCase() inside loop.",
      answer: `let arr = ['cake','pie'];
let result = [];
for (let word of arr) {
  result.push(word.toUpperCase());
}
console.log(result);`,
    },
    {
      story: "🧩 Puzzle Maker: 'Join the letters into a word!'",
      question: "Join ['L','O','O','P'] into 'LOOP'.",
      test: () => {
        const arr = ["L", "O", "O", "P"];
        let str = "";
        for (let ch of arr) str += ch;
        return str === "LOOP";
      },
      hint: "Add each element to the result string.",
      answer: `let arr = ['L','O','O','P'];
let result = '';
for (let ch of arr) {
  result += ch;
}
console.log(result);`,
    },
    {
      story: "⚡ Final Boss: 'Show your loop mastery!'",
      question: "Print 'Loop Quest' 5 times using any loop.",
      test: () => {
        let out = [];
        for (let i = 0; i < 5; i++) out.push("Loop Quest");
        return (
          JSON.stringify(out) ===
          JSON.stringify([
            "Loop Quest",
            "Loop Quest",
            "Loop Quest",
            "Loop Quest",
            "Loop Quest",
          ])
        );
      },
      hint: "Repeat the same text multiple times.",
      answer: `for (let i = 0; i < 5; i++) {
  console.log("Loop Quest");
}`,
    },
  ];

  function loadProblem() {
    const p = problems[current];
    story.textContent = p.story;
    question.textContent = "Q" + (current + 1) + ": " + p.question;
    codeBox.value = "";
    output.textContent = "";
    feedback.textContent = "";
  }

  function animateRun() {
    codeBox.classList.add("run-anim");
    setTimeout(() => codeBox.classList.remove("run-anim"), 400);
  }

  function showFeedback(isCorrect) {
    feedback.className = isCorrect ? "correct" : "wrong";
    feedback.textContent = isCorrect ? "✅ Correct!" : "❌ Try again!";
  }

  function updateScore(points) {
    score += points;
    if (score < 0) score = 0;
    scoreBox.textContent = "Score: " + score;
    scoreBox.style.animation = "pop 0.5s ease";
    setTimeout(() => (scoreBox.style.animation = ""), 500);
  }

  runBtn.addEventListener("click", () => {
    animateRun();
    const p = problems[current];
    try {
      const result = p.test();
      if (result) {
        if (!p.done) {
          p.done = true;
          updateScore(10);
        }
        showFeedback(true);
        output.textContent = "Output looks correct!";
        setTimeout(() => {
          current = (current + 1) % problems.length;
          loadProblem();
        }, 1200);
      } else {
        showFeedback(false);
        output.textContent = "Output doesn't match expected result.";
      }
    } catch (e) {
      showFeedback(false);
      output.textContent = "Error: " + e.message;
    }
  });

  teachBtn.addEventListener("click", () => {
    const p = problems[current];
    output.textContent = "💡 Hint: " + p.hint;
  });

  compareBtn.addEventListener("click", () => {
    output.textContent =
      "⚔ Compare: Try another loop type to solve the same problem!";
  });

  answerBtn.addEventListener("click", () => {
    const p = problems[current];
    if (score >= 30) {
      updateScore(-30);
      output.textContent = "🧠 Full Answer:\n" + p.answer;
    } else {
      output.textContent = "❌ Not enough points for full answer!";
    }
  });

  loadProblem();
});
