// src/mock/mockData.js
// ─────────────────────────────────────────────────────────────────────────────
// MEMBER B: This file powers your entire UI without needing the backend.
// Every function returns realistic fake data after a short delay.
// Member C will swap these out for real API calls during integration.
// DO NOT delete this file — it stays as a fallback.
// ─────────────────────────────────────────────────────────────────────────────

// Simulate network delay so the UI looks realistic
const delay = (ms = 1200) => new Promise(res => setTimeout(res, ms));

// ─── MOCK: Explain a topic ────────────────────────────────────────────────────
export async function mockExplainTopic(topic) {
  await delay(1400);
  return {
    success: true,
    data: {
      topic,
      explanation: `## Overview
**${topic}** is a fundamental concept in computer science that forms the backbone of many real-world applications.

## How It Works
1. **Initialization** — The process begins by setting up the necessary data structures and variables.
2. **Processing** — Each element is evaluated according to the core algorithm logic.
3. **Optimization** — The algorithm refines its approach based on intermediate results.
4. **Output** — The final result is produced and returned to the caller.

## Simple Analogy
Think of **${topic}** like organizing a library. Instead of searching every single shelf randomly, you use a systematic approach — first checking the category, then the author, then the title. This saves enormous time compared to brute-force searching.

## Example
\`\`\`
Input:  [5, 3, 8, 1, 9, 2]
Step 1: Identify the structure → unsorted array
Step 2: Apply ${topic} logic → compare and rearrange
Step 3: Result → [1, 2, 3, 5, 8, 9]
Time complexity: O(n log n)
\`\`\`

## Key Points to Remember
- **${topic}** operates in O(n log n) average time complexity
- Space complexity is O(n) in most implementations
- It is **stable** — equal elements maintain their original order
- Best used when data size is large (n > 1000)
- Widely used in database indexing and search engines`
    }
  };
}

// ─── MOCK: Chat follow-up ─────────────────────────────────────────────────────
export async function mockChatMessage(question) {
  await delay(1000);
  const responses = {
    'give me an example': `## Concrete Example\n\nLet's walk through a real scenario:\n\n**Scenario:** You have a list of 1000 student names to sort alphabetically.\n\n\`\`\`\nStep 1: Split the list in half → 500 + 500\nStep 2: Sort each half independently\nStep 3: Merge both sorted halves\nResult: Fully sorted list in ~10,000 operations\nBrute force would need: 1,000,000 operations\n\`\`\`\n\n**Key insight:** Dividing the problem makes it exponentially faster.`,
    'explain step by step': `## Step-by-Step Breakdown\n\n**Step 1 — Understand the input**\nIdentify what data you're working with and its size.\n\n**Step 2 — Choose the right approach**\nBased on constraints (time, space, stability), select your strategy.\n\n**Step 3 — Implement the core logic**\nWrite the main loop or recursive function.\n\n**Step 4 — Handle edge cases**\nEmpty input, single element, duplicates.\n\n**Step 5 — Test and verify**\nRun against known inputs to confirm correctness.`,
    'test me': `## Quick Quiz — Test Yourself!\n\n**Q1:** What is the time complexity of this concept?\n- A) O(n²)\n- B) O(n log n) ✓\n- C) O(1)\n- D) O(log n)\n\n**Q2:** When would you NOT use this approach?\n- A) Large datasets\n- B) When stability matters\n- C) Very small arrays (n < 10) ✓\n- D) Sorted data\n\n**Q3:** What does "stable" mean in sorting?\nAnswer: Equal elements maintain their **original relative order** after sorting.`,
    'simplify this': `## Simplified Explanation 🟢\n\nImagine you have a messy deck of playing cards.\n\n**The simple version:**\n1. Split the deck into two piles\n2. Sort each pile separately\n3. Merge them back together by comparing the top cards\n\nThat's it! The magic is in **splitting** — smaller problems are much easier to solve.\n\n**One sentence summary:** Divide the big problem into tiny pieces, solve the tiny pieces, then combine the answers.`,
  };

  const lowerQ = question.toLowerCase();
  for (const [key, val] of Object.entries(responses)) {
    if (lowerQ.includes(key.split(' ')[0])) {
      return { success: true, data: { answer: val } };
    }
  }

  return {
    success: true,
    data: {
      answer: `## Answer\n\nGreat follow-up question about **"${question}"**!\n\nThis builds on what we discussed. The key insight here is that understanding the underlying principles lets you apply the concept in new contexts.\n\n**In practice:** When you encounter this in an exam or project, focus on:\n- The core mechanism (what happens step by step)\n- The time/space tradeoff\n- Real-world use cases\n\n**Pro tip:** Drawing it out on paper always helps — visualizing the data flow makes abstract concepts concrete.`
    }
  };
}

// ─── MOCK: Upload PDF ─────────────────────────────────────────────────────────
export async function mockUploadPDF(file) {
  await delay(1800);
  return {
    success: true,
    data: {
      fileId: 'mock-file-' + Date.now(),
      filename: file.name,
      pages: Math.floor(Math.random() * 20) + 5,
      wordCount: Math.floor(Math.random() * 4000) + 1500,
      previewText: 'Introduction to Data Structures and Algorithms. This chapter covers fundamental concepts including arrays, linked lists, trees, and graphs. Students will learn to analyze algorithm complexity using Big-O notation...'
    }
  };
}

// ─── MOCK: Summarize PDF ──────────────────────────────────────────────────────
export async function mockSummarizePDF(filename) {
  await delay(2200);
  return {
    success: true,
    data: {
      summary: `## 📚 Topics Covered
- **Data Structures:** Arrays, Linked Lists, Stacks, Queues, Trees, Graphs
- **Algorithms:** Sorting (Merge, Quick, Heap), Searching (Binary, BFS, DFS)
- **Complexity Analysis:** Big-O, Big-Omega, Theta notation
- **Dynamic Programming:** Memoization, tabulation, classic DP problems
- **Graph Theory:** Shortest path, minimum spanning tree, topological sort

## 🔑 Core Concepts Explained

**Arrays vs Linked Lists:** Arrays offer O(1) random access but O(n) insertion. Linked lists offer O(1) insertion at head but O(n) access. Choose based on your dominant operation.

**Tree Traversals:** Three main methods — Inorder (Left→Root→Right gives sorted output for BST), Preorder (Root first, used for copying trees), Postorder (Root last, used for deletion).

**Dynamic Programming:** Break problems into overlapping subproblems. Store results to avoid recomputation. Key insight: if a problem has optimal substructure + overlapping subproblems → use DP.

## 📝 Key Definitions
- **Big-O Notation:** Upper bound on algorithm time/space growth
- **Recursion:** Function calling itself with a smaller subproblem
- **Hashing:** Mapping keys to array indices via hash function
- **Greedy Algorithm:** Always picks the locally optimal choice

## 💡 What You Must Remember
- Arrays are contiguous memory; linked lists are scattered nodes connected by pointers
- BST inorder traversal always gives sorted sequence
- BFS uses a queue; DFS uses a stack (or recursion)
- DP requires both optimal substructure AND overlapping subproblems
- Dijkstra fails on negative weights — use Bellman-Ford instead

## ❓ Likely Exam Questions
1. Compare and contrast BFS and DFS with respect to time complexity and use cases
2. Explain when you would use dynamic programming over greedy algorithms
3. Trace through a merge sort on the array: [7, 2, 9, 4, 1, 6]`
    }
  };
}

// ─── MOCK: Ask about PDF ──────────────────────────────────────────────────────
export async function mockAskAboutPDF(question) {
  await delay(1300);
  return {
    success: true,
    data: {
      answer: `**From your notes:** The document covers this topic in Section 3, explaining that the concept involves a systematic approach to problem decomposition.

**Explanation:** Based on your uploaded notes, "${question}" relates to the fundamental principle where we break a complex problem into manageable subproblems. Your lecture specifically mentions that this approach achieves O(n log n) time complexity in the average case.

**Extra tip:** Your notes also mention this appears frequently in exam questions — particularly the comparison between iterative and recursive implementations. Make sure you can trace through both approaches on paper.`
    }
  };
}

// ─── MOCK: Generate Quiz ──────────────────────────────────────────────────────
export async function mockGenerateQuiz(topic, numQuestions) {
  await delay(2000);

  const allQuestions = [
    {
      id: 1,
      type: 'multiple_choice',
      question: `What is the average time complexity of ${topic}?`,
      options: ['A) O(n²)', 'B) O(n log n)', 'C) O(n)', 'D) O(log n)'],
      correct: 'B) O(n log n)',
      explanation: 'O(n log n) is the average case. The log n factor comes from the divide step, and n comes from the merge/combine step.'
    },
    {
      id: 2,
      type: 'multiple_choice',
      question: `Which data structure is most commonly used internally by ${topic}?`,
      options: ['A) Stack', 'B) Queue', 'C) Hash Table', 'D) Tree'],
      correct: 'D) Tree',
      explanation: 'Tree structures naturally represent the recursive decomposition inherent in divide-and-conquer algorithms like this one.'
    },
    {
      id: 3,
      type: 'short_answer',
      question: `Explain in your own words what "${topic}" does and why it is useful.`,
      answer: `${topic} is an algorithm/concept that solves a specific computational problem efficiently. It is useful because it reduces time complexity compared to brute-force approaches and scales well with large inputs.`,
      explanation: 'Key points: describe the mechanism, state the time complexity, and give at least one real-world application.'
    },
    {
      id: 4,
      type: 'multiple_choice',
      question: `What is the WORST case space complexity of ${topic}?`,
      options: ['A) O(1)', 'B) O(log n)', 'C) O(n)', 'D) O(n²)'],
      correct: 'C) O(n)',
      explanation: 'O(n) space is needed to store intermediate results. Some implementations achieve O(log n) for the call stack only.'
    },
    {
      id: 5,
      type: 'multiple_choice',
      question: `Which statement about ${topic} is TRUE?`,
      options: [
        'A) It always requires O(n²) comparisons',
        'B) It cannot handle duplicate values',
        'C) It is a stable algorithm in most implementations',
        'D) It only works on numeric data'
      ],
      correct: 'C) It is a stable algorithm in most implementations',
      explanation: 'Stability means elements with equal keys maintain their original order. This property is critical in multi-key sorting scenarios.'
    },
    {
      id: 6,
      type: 'short_answer',
      question: `Give a real-world example where ${topic} would be the best choice.`,
      answer: 'Examples include: sorting a large database of records, ranking search results, processing financial transactions in order, or organizing large log files.',
      explanation: 'Real-world applications demonstrate your understanding beyond just the theory.'
    },
    {
      id: 7,
      type: 'multiple_choice',
      question: `In ${topic}, what happens when the input is already sorted?`,
      options: [
        'A) It becomes O(n) — faster',
        'B) It becomes O(n²) — slower',
        'C) Performance is unchanged at O(n log n)',
        'D) It crashes with an error'
      ],
      correct: 'C) Performance is unchanged at O(n log n)',
      explanation: 'Unlike some algorithms (like insertion sort which becomes O(n) for sorted input), this algorithm performs consistently regardless of input order.'
    },
    {
      id: 8,
      type: 'short_answer',
      question: `What is the difference between time complexity and space complexity? Why do both matter for ${topic}?`,
      answer: 'Time complexity measures how execution time grows with input size. Space complexity measures memory usage. Both matter because real systems have both CPU and RAM limits.',
      explanation: 'Understanding both dimensions is essential for production system design.'
    },
    {
      id: 9,
      type: 'multiple_choice',
      question: `Which algorithmic paradigm does ${topic} primarily use?`,
      options: [
        'A) Greedy',
        'B) Dynamic Programming',
        'C) Divide and Conquer',
        'D) Backtracking'
      ],
      correct: 'C) Divide and Conquer',
      explanation: 'Divide and Conquer: split the problem, solve independently, combine results. This gives the characteristic O(n log n) complexity.'
    },
    {
      id: 10,
      type: 'multiple_choice',
      question: `When would you prefer NOT to use ${topic}?`,
      options: [
        'A) When dealing with very large datasets (n > 1 million)',
        'B) When sorting a small array (n < 20)',
        'C) When stability is required',
        'D) When working with strings'
      ],
      correct: 'B) When sorting a small array (n < 20)',
      explanation: 'For tiny arrays, simpler algorithms like insertion sort are faster due to lower overhead. Many real implementations switch to insertion sort below a threshold.'
    }
  ];

  return {
    success: true,
    data: {
      quiz: allQuestions.slice(0, numQuestions),
      topic,
      totalQuestions: numQuestions
    }
  };
}

// ─── MOCK: Voice Question ─────────────────────────────────────────────────────
export async function mockProcessVoice(text) {
  await delay(1100);
  return {
    success: true,
    data: {
      question: text,
      answer: `Great question! ${text.replace('?', '')} is a concept you'll use throughout your CS career. Here's the short version: it works by breaking the problem into smaller pieces, solving each piece efficiently, and combining the results. The key thing to remember is that this gives you a huge speed advantage — instead of checking every possibility, you eliminate large chunks at once. Think of it like finding a word in a dictionary: you don't read every page, you jump to the right section immediately. That's the core idea. Hope that helps — try asking me to go deeper on any part of this!`,
      textForSpeech: `Great question! This concept works by breaking the problem into smaller pieces, solving each piece efficiently, and combining the results. The key thing to remember is that this gives you a huge speed advantage. Think of it like finding a word in a dictionary — you jump straight to the right section. Hope that helps!`
    }
  };
}
