import React, { useState, useEffect, useMemo } from "react";
import { ChevronDown, ChevronRight, Check, RotateCcw } from "lucide-react";

const STORAGE_KEY = "striver-a2z-progress-v1";

const TIERS = [
  {
    color: "#4FD1C5",
    title: "Foundations",
    subtitle: "Do these first — every later pattern assumes you have them cold.",
    patterns: [
      {
        name: "Sorting Algorithms",
        items: [
          "Selection Sort",
          "Bubble Sort",
          "Insertion Sort",
          "Merge Sort",
          "Quick Sort",
          "Recursive Bubble Sort",
          "Recursive Insertion Sort",
        ],
      },
      {
        name: "Recursion Basics",
        items: [
          "Print your name N times",
          "Print 1 to N and N to 1",
          "Sum of the first N numbers",
          "Factorial of N",
          "Reverse an array recursively",
          "Check if a string is a palindrome recursively",
          "Nth Fibonacci number recursively",
        ],
      },
    ],
  },
  {
    color: "#4FA8E8",
    title: "Core Array & Searching Patterns",
    subtitle: "Highest interview ROI. Master this tier before anything else.",
    patterns: [
      {
        name: "Two Pointers",
        items: [
          "Pair with target sum (sorted array)",
          "3Sum",
          "4Sum",
          "Trapping Rain Water",
          "Container With Most Water",
          "Sort an array of 0s, 1s and 2s (Dutch flag)",
        ],
      },
      {
        name: "Sliding Window",
        items: [
          "Longest substring without repeating characters",
          "Max consecutive ones III",
          "Fruits into baskets (≤2 distinct types)",
          "Longest substring with at most K distinct characters",
          "Longest repeating character replacement",
          "Binary subarrays with sum",
          "Count number of nice subarrays",
          "Substrings with all three characters",
          "Minimum window substring",
        ],
      },
      {
        name: "Prefix Sum & Kadane's",
        items: [
          "Kadane's algorithm (maximum subarray sum)",
          "Print the maximum subarray",
          "Maximum product subarray",
          "Count subarrays with sum K",
          "Longest subarray with sum 0",
          "Count subarrays with XOR K",
          "Subarray sums divisible by K",
        ],
      },
      {
        name: "Array Scanning & Rearrangement",
        items: [
          "Next Permutation",
          "Rearrange array elements by sign",
          "Leaders in an array",
          "Majority element (> n/2)",
          "Majority element (> n/3)",
          "Set matrix zeroes",
          "Rotate matrix by 90°",
          "Spiral traversal of a matrix",
          "Pascal's Triangle",
          "Merge overlapping intervals",
          "Merge two sorted arrays without extra space",
          "Find the repeating and missing number",
          "Count inversions",
          "Count reverse pairs",
          "Longest consecutive sequence",
        ],
      },
      {
        name: "String Basics & Manipulation",
        items: [
          "Remove outermost parentheses",
          "Reverse words in a string",
          "Largest odd number in a string",
          "Longest common prefix",
          "Check if a string is a rotation of another",
          "Maximum nesting depth of parentheses",
          "Roman to Integer",
          "Integer to Roman",
          "String to Integer (atoi)",
          "Longest palindromic substring",
          "Sum of beauty of all substrings",
          "Reverse every word in a string",
        ],
      },
      {
        name: "Binary Search on Arrays",
        items: [
          "Lower bound / upper bound",
          "Search insert position",
          "Floor and ceil in a sorted array",
          "First and last occurrence of an element",
          "Search in rotated sorted array I",
          "Search in rotated sorted array II (duplicates)",
          "Find minimum in rotated sorted array",
          "How many times has the array been rotated",
          "Single element in a sorted array",
          "Find the peak element",
        ],
      },
      {
        name: "Binary Search on Answer",
        items: [
          "Square root of a number",
          "Nth root of a number",
          "Koko eating bananas",
          "Minimum days to make M bouquets",
          "Smallest divisor given a threshold",
          "Capacity to ship packages within D days",
          "Kth missing positive number",
          "Aggressive cows",
          "Book allocation / split largest sum / painter's partition",
          "Median of two sorted arrays",
          "Kth element of two sorted arrays",
          "Row with maximum 1s / search a 2D sorted matrix",
        ],
      },
      {
        name: "Hashing & Frequency Counting",
        items: [
          "Two Sum (unsorted, hashmap)",
          "Union of two sorted arrays",
          "Longest subarray with sum K (using a map)",
          "Sort characters by frequency",
          "Check if two strings are anagrams",
          "Isomorphic strings",
        ],
      },
    ],
  },
  {
    color: "#7C8CF0",
    title: "Linked List, Stacks/Queues, Backtracking & Bits",
    subtitle: "Data-structure manipulation and 'try every path' thinking.",
    patterns: [
      {
        name: "Linked List Fundamentals",
        items: [
          "Introduction to a linked list",
          "Insert/delete at head, tail, given position",
          "Traverse a linked list",
          "Delete a given node (O(1) access)",
          "Find the length of a linked list",
          "Search an element in a linked list",
          "Introduction to a doubly linked list",
          "Reverse a doubly linked list",
        ],
      },
      {
        name: "Fast & Slow Pointers",
        items: [
          "Find the middle of a linked list",
          "Detect a cycle in a linked list",
          "Find the starting point of the cycle",
          "Length of the loop",
          "Happy Number",
        ],
      },
      {
        name: "LL Reversal & In-Place Manipulation",
        items: [
          "Reverse a linked list (iterative & recursive)",
          "Check if a linked list is a palindrome",
          "Reverse nodes in groups of K",
          "Rotate a linked list",
          "Remove the Nth node from the end",
          "Delete the middle node",
          "Segregate odd and even nodes",
          "Sort a linked list",
          "Sort a linked list of 0s, 1s and 2s",
        ],
      },
      {
        name: "Advanced Linked List",
        items: [
          "Find the intersection point of two linked lists",
          "Add 1 to a number represented as a linked list",
          "Add two numbers as linked lists",
          "Flatten a multilevel / sorted linked list",
          "Copy a list with a random pointer",
          "Merge two sorted linked lists",
          "Merge K sorted linked lists",
        ],
      },
      {
        name: "Stack & Queue Fundamentals",
        items: [
          "Implement a stack using an array",
          "Implement a queue using an array",
          "Implement a stack using a queue, and vice versa",
          "Implement a stack using a linked list",
          "Implement a queue using a linked list",
        ],
      },
      {
        name: "Monotonic Stack",
        items: [
          "Next greater element",
          "Next greater element II (circular)",
          "Next smaller element",
          "Number of NGEs to the right",
          "Trapping rain water (stack method)",
          "Sum of subarray minimums",
          "Asteroid collision",
          "Sum of subarray ranges",
          "Remove K digits",
          "Largest rectangle in a histogram",
          "Maximal rectangle in a binary matrix",
          "Sliding window maximum",
        ],
      },
      {
        name: "Stack/Queue Simulation & Design",
        items: [
          "Check for balanced parentheses",
          "Min Stack (O(1) getMin)",
          "Infix to postfix / prefix",
          "Postfix / prefix to infix",
          "Stock span problem",
          "The celebrity problem",
          "LRU cache",
          "LFU cache",
        ],
      },
      {
        name: "Backtracking",
        items: [
          "Print all subsequences / subsets",
          "Subsequences with sum K",
          "Combination Sum",
          "Combination Sum II",
          "Subset Sum I",
          "Subset Sum II",
          "Combination Sum III",
          "Letter combinations of a phone number",
          "Palindrome Partitioning",
          "Word Search",
          "N-Queens",
          "Rat in a Maze",
          "M-Coloring problem",
          "Sudoku Solver",
          "Expression Add Operators",
        ],
      },
      {
        name: "Bit Manipulation",
        items: [
          "Check / set / unset the ith bit, clear last i bits",
          "Check if a number is a power of 2",
          "Count set bits (multiple approaches)",
          "Divide two integers without * or /",
          "Count bits to flip (Hamming distance)",
          "Single Number (XOR trick)",
          "Single Number II (every element thrice except one)",
          "Single Number III (two elements appear once)",
          "Power set using bit masking",
          "XOR of numbers from 1 to N",
          "Swap two numbers without a temp variable",
          "Prime factorization using smallest prime factor / sieve",
        ],
      },
    ],
  },
  {
    color: "#A57EEA",
    title: "Trees, BST, Heaps & Greedy",
    subtitle: "Hierarchical structures and locally-optimal choices.",
    patterns: [
      {
        name: "Tree Traversals",
        items: [
          "Preorder, inorder, postorder (recursive)",
          "Level order traversal (BFS)",
          "Iterative preorder, inorder, postorder",
          "Pre + in + postorder in a single traversal",
          "Morris inorder traversal",
          "Morris preorder traversal",
          "Vertical order traversal",
          "Boundary traversal",
        ],
      },
      {
        name: "Tree Structure & Properties",
        items: [
          "Height of a binary tree",
          "Check if a binary tree is balanced",
          "Diameter of a binary tree",
          "Maximum path sum",
          "Check if two trees are identical",
          "Zigzag (spiral) level order traversal",
          "Top view of a binary tree",
          "Bottom view of a binary tree",
          "Left / right view",
          "Check if a tree is symmetric",
          "Root-to-node path",
          "Lowest common ancestor",
          "Maximum width of a tree",
          "Children sum property",
          "Print all nodes at distance K",
          "Minimum time to burn a binary tree",
          "Count nodes in a complete binary tree",
          "Construct tree from preorder + inorder",
          "Construct tree from postorder + inorder",
          "Serialize and deserialize a binary tree",
          "Flatten a binary tree to a linked list",
        ],
      },
      {
        name: "Binary Search Trees",
        items: [
          "Search in a BST",
          "Find min / max in a BST",
          "Ceil in a BST",
          "Floor in a BST",
          "Insert a node in a BST",
          "Delete a node in a BST",
          "Kth smallest / largest in a BST",
          "Check if a tree is a valid BST",
          "Lowest common ancestor in a BST",
          "Construct a BST from preorder",
          "Inorder predecessor / successor",
          "Merge two BSTs",
          "Two Sum in a BST",
          "Recover a BST (two nodes swapped)",
          "Largest BST in a binary tree",
        ],
      },
      {
        name: "Heaps / Top-K",
        items: [
          "Implement a min-heap and max-heap",
          "Kth largest / smallest element in an array",
          "Sort an array using a heap",
          "K largest / smallest elements",
          "Kth largest element in a stream",
          "K closest points to the origin",
          "Top K frequent elements",
          "Task Scheduler",
          "Hand of Straights",
          "Connect ropes / minimum cost to connect sticks",
          "Merge K sorted arrays",
        ],
      },
      {
        name: "Two-Heap Pattern",
        items: ["Find the median from a data stream", "Sliding window median", "Design Twitter"],
      },
      {
        name: "Greedy",
        items: [
          "Assign cookies",
          "Minimum number of coins / currency notes",
          "Lemonade change",
          "Valid parenthesis string",
          "N meetings in one room",
          "Jump Game",
          "Jump Game II",
          "Minimum number of platforms",
          "Job sequencing problem",
          "Candy distribution",
          "Insert Interval",
          "Merge Intervals",
          "Non-overlapping intervals / min arrows to burst balloons",
          "Shortest job first scheduling",
        ],
      },
    ],
  },
  {
    color: "#CB6FDB",
    title: "Graphs",
    subtitle: "BFS/DFS traversal underlies almost everything in this tier.",
    patterns: [
      {
        name: "Traversal & Grid Problems",
        items: [
          "BFS traversal of a graph",
          "DFS traversal of a graph",
          "Number of provinces",
          "Number of islands",
          "Flood fill",
          "Rotten oranges",
          "01 Matrix (distance of nearest 0)",
          "Surrounded regions",
          "Number of enclaves",
          "Number of distinct islands",
          "Word Ladder I",
          "Bipartite graph check",
        ],
      },
      {
        name: "Cycle Detection & Topological Sort",
        items: [
          "Detect cycle in an undirected graph (BFS & DFS)",
          "Detect cycle in a directed graph (DFS)",
          "Topological sort (DFS)",
          "Topological sort — Kahn's algorithm (BFS)",
          "Course Schedule I",
          "Course Schedule II",
          "Find eventual safe states",
          "Alien Dictionary",
        ],
      },
      {
        name: "Shortest Path",
        items: [
          "Shortest path in a DAG",
          "Shortest path in an undirected graph (unit weights)",
          "Word Ladder II",
          "Dijkstra's algorithm",
          "Print the shortest path (Dijkstra)",
          "Shortest distance in a binary maze",
          "Path with minimum effort",
          "Cheapest flights within K stops",
          "Network delay time",
          "Number of ways to arrive at the destination",
          "Minimum multiplications to reach the end",
          "Bellman-Ford algorithm",
          "Floyd-Warshall algorithm",
          "City with the smallest number of neighbours",
        ],
      },
      {
        name: "MST & Disjoint Set (Union-Find)",
        items: [
          "Minimum spanning tree — Prim's algorithm",
          "Disjoint set — union by rank/size, path compression",
          "Minimum spanning tree — Kruskal's algorithm",
          "Number of operations to make network connected",
          "Most stones removed with same row or column",
          "Accounts merge",
          "Number of islands II (online queries)",
          "Making a large island",
          "Swim in rising water",
        ],
      },
      {
        name: "Strongly Connected & Critical Points",
        items: [
          "Strongly connected components — Kosaraju's algorithm",
          "Bridges in a graph",
          "Articulation points",
        ],
      },
    ],
  },
  {
    color: "#E8708F",
    title: "Dynamic Programming",
    subtitle: "The biggest chapter — tackle it once Tiers 1-4 feel solid.",
    patterns: [
      {
        name: "1D DP",
        items: [
          "Climbing stairs",
          "Frog jump",
          "Frog jump with K distances",
          "House Robber (max sum, no adjacent elements)",
          "House Robber II (circular)",
        ],
      },
      {
        name: "DP on Grids",
        items: [
          "Ninja's training",
          "Unique paths",
          "Unique paths II (with obstacles)",
          "Minimum path sum",
          "Triangle — minimum path sum",
          "Minimum / maximum falling path sum",
          "Cherry pickup II",
        ],
      },
      {
        name: "0/1 Knapsack Family",
        items: [
          "0/1 Knapsack",
          "Subset sum equal to K",
          "Partition equal subset sum",
          "Partition into 2 subsets with minimum absolute difference",
          "Count subsets with sum K",
          "Count partitions with a given difference",
          "Target Sum",
        ],
      },
      {
        name: "Unbounded Knapsack Family",
        items: ["Unbounded knapsack", "Coin change — minimum coins", "Coin change II — number of ways", "Rod cutting problem"],
      },
      {
        name: "DP on Subsequences & Strings",
        items: [
          "Longest common subsequence",
          "Print the LCS",
          "Longest common substring",
          "Longest palindromic subsequence",
          "Minimum insertions to make a string palindrome",
          "Minimum insertions/deletions to convert A to B",
          "Shortest common supersequence",
          "Distinct subsequences",
          "Edit distance",
          "Wildcard matching",
        ],
      },
      {
        name: "DP on Stocks",
        items: [
          "Best time to buy & sell stock",
          "Buy & sell stock II (unlimited transactions)",
          "Buy & sell stock III (max 2 transactions)",
          "Buy & sell stock IV (max K transactions)",
          "Buy & sell with cooldown",
          "Buy & sell with transaction fee",
        ],
      },
      {
        name: "DP on LIS",
        items: [
          "Longest increasing subsequence",
          "Print the LIS",
          "Largest divisible subset",
          "Longest string chain",
          "Longest bitonic subsequence",
          "Number of longest increasing subsequences",
        ],
      },
      {
        name: "MCM / Partition DP",
        items: [
          "Matrix chain multiplication",
          "Minimum cost to cut a stick",
          "Burst balloons",
          "Evaluate boolean expression to true",
          "Palindrome partitioning II (min cuts)",
          "Partition array for maximum sum",
        ],
      },
      {
        name: "DP on Squares",
        items: ["Maximum rectangle area with all 1s (binary matrix)", "Count square submatrices with all ones"],
      },
    ],
  },
  {
    color: "#E8A15C",
    title: "Tries & Advanced Strings",
    subtitle: "Lower priority — pick up if a target company leans string-heavy.",
    patterns: [
      {
        name: "Trie",
        items: [
          "Implement Trie (insert, search, startsWith)",
          "Implement Trie II (count words equal to / with a prefix)",
          "Longest word with all prefixes present",
          "Number of distinct substrings in a string",
          "Maximum XOR of two numbers in an array",
          "Maximum XOR with an element from an array",
        ],
      },
      {
        name: "Advanced String Matching",
        items: [
          "KMP algorithm / LPS array",
          "Z-function",
          "Count occurrences of a pattern (Rabin-Karp)",
          "Minimum characters to add in front to make a palindrome",
          "Check for anagram",
          "Count and Say",
          "Compare version numbers",
        ],
      },
    ],
  },
];

function Checkbox({ checked, color }) {
  return (
    <span
      className="checkbox"
      style={{
        display: "flex",
        height: "20px",
        width: "20px",
        flexShrink: 0,
        alignItems: "center",
        justifyContent: "center",
        marginTop: "2px",
        borderColor: checked ? color : undefined,
        background: checked ? color : "transparent",
      }}
    >
      {checked ? <Check size={13} strokeWidth={3} color="#10141C" /> : null}
    </span>
  );
}

function ItemRow({ id, text, checked, color, onToggle }) {
  return (
    <button className="row-btn" onClick={() => onToggle(id)} style={{ display: "flex", gap: "10px", padding: "7px 8px" }}>
      <Checkbox checked={checked} color={color} />
      <span className={"item-text" + (checked ? " done" : "")} style={{ fontSize: "14.5px", lineHeight: "1.4" }}>
        {text}
      </span>
    </button>
  );
}

function PatternGroup({ tIdx, pIdx, pattern, color, completed, onToggle }) {
  const total = pattern.items.length;
  let done = 0;
  for (let iIdx = 0; iIdx < pattern.items.length; iIdx++) {
    if (completed.has(tIdx + "-" + pIdx + "-" + iIdx)) done++;
  }
  return (
    <div style={{ marginBottom: "18px" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "8px", padding: "0 8px", marginBottom: "4px" }}>
        <h4 className="font-mono pattern-label" style={{ fontSize: "11px", color: color, margin: 0 }}>
          {pattern.name}
        </h4>
        <span className="font-mono faint" style={{ fontSize: "11px" }}>
          {done}/{total}
        </span>
      </div>
      <div>
        {pattern.items.map((item, iIdx) => {
          const id = tIdx + "-" + pIdx + "-" + iIdx;
          return <ItemRow key={id} id={id} text={item} checked={completed.has(id)} color={color} onToggle={onToggle} />;
        })}
      </div>
    </div>
  );
}

function TierCard({ tier, tIdx, completed, onToggle, expanded, onToggleExpand }) {
  let total = 0;
  let done = 0;
  tier.patterns.forEach((p, pIdx) => {
    p.items.forEach((_, iIdx) => {
      total++;
      if (completed.has(tIdx + "-" + pIdx + "-" + iIdx)) done++;
    });
  });

  return (
    <div className="tier-card" style={{ marginBottom: "12px" }}>
      <button
        onClick={onToggleExpand}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          gap: "12px",
          padding: "16px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span
          className="tier-badge font-mono"
          style={{ height: "32px", width: "32px", background: tier.color + "22", color: tier.color, fontSize: "14px" }}
        >
          {tIdx}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 className="font-display" style={{ fontSize: "15.5px", fontWeight: 600, color: "#ECEDF2", margin: 0 }}>
            {tier.title}
          </h3>
          <p className="muted" style={{ fontSize: "12.5px", marginTop: "2px", marginBottom: 0, lineHeight: "1.4" }}>
            {tier.subtitle}
          </p>
        </div>
        <div style={{ display: "flex", flexShrink: 0, flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
          <span className="font-mono muted" style={{ fontSize: "12px" }}>
            {done}/{total}
          </span>
          {expanded ? <ChevronDown size={16} color="#5A6275" /> : <ChevronRight size={16} color="#5A6275" />}
        </div>
      </button>
      {expanded ? (
        <div className="tier-body" style={{ padding: "12px 16px 16px" }}>
          {tier.patterns.map((pattern, pIdx) => (
            <PatternGroup key={pIdx} tIdx={tIdx} pIdx={pIdx} pattern={pattern} color={tier.color} completed={completed} onToggle={onToggle} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

      .dsa-root { background:#10141C; font-family:'Manrope',sans-serif; color:#ECEDF2; }
      .font-display { font-family:'Space Grotesk',sans-serif; }
      .font-mono { font-family:'JetBrains Mono',monospace; }
      .eyebrow { color:#5A6275; }
      .muted { color:#8891A3; }
      .faint { color:#5A6275; }
      .pattern-label { text-transform:uppercase; letter-spacing:0.08em; }

      .tier-card { background:#161B25; border:1px solid #232A38; border-radius:16px; overflow:hidden; }
      .tier-body { border-top:1px solid #232A38; }
      .tier-badge { border-radius:999px; display:flex; align-items:center; justify-content:center; font-weight:600; flex-shrink:0; }

      .row-btn { background:transparent; border:none; cursor:pointer; text-align:left; width:100%; border-radius:10px; transition:background-color 0.15s ease; align-items:flex-start; }
      .row-btn:hover { background:rgba(255,255,255,0.04); }
      .row-btn:active { background:rgba(255,255,255,0.07); }

      .item-text { color:#DDE0E8; }
      .item-text.done { color:#5A6275; text-decoration:line-through; }

      .checkbox { border:1.5px solid #3A4152; border-radius:6px; }

      .reset-btn { background:transparent; border:1px solid #232A38; color:#8891A3; border-radius:8px; cursor:pointer; transition:color 0.15s ease, border-color 0.15s ease; }
      .reset-btn:hover { color:#ECEDF2; border-color:#3A4152; }

      .confirm-yes { background:rgba(232,112,143,0.15); color:#E8708F; border:none; border-radius:8px; cursor:pointer; }
      .confirm-cancel { background:transparent; color:#8891A3; border:none; cursor:pointer; border-radius:8px; }

      .seg-fill { transition:width 0.5s ease; }

      a.credit-link { color:#8891A3; text-decoration:underline; }
    `}</style>
  );
}

export default function DSATracker() {
  const [completed, setCompleted] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(new Set([0]));
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        setCompleted(new Set(arr));
      }
    } catch (e) {
      // no saved progress yet — start fresh
    } finally {
      setLoading(false);
    }
  }, []);

  const persist = (nextSet) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(nextSet)));
    } catch (e) {
      // ignore
    }
  };

  const handleToggle = (id) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      persist(next);
      return next;
    });
  };

  const handleToggleExpand = (tIdx) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(tIdx)) next.delete(tIdx);
      else next.add(tIdx);
      return next;
    });
  };

  const handleReset = () => {
    setCompleted(new Set());
    persist(new Set());
    setShowResetConfirm(false);
  };

  const { overallDone, overallTotal, tierStats } = useMemo(() => {
    let oDone = 0;
    let oTotal = 0;
    const stats = TIERS.map((tier, tIdx) => {
      let total = 0;
      let done = 0;
      tier.patterns.forEach((p, pIdx) => {
        p.items.forEach((_, iIdx) => {
          total++;
          if (completed.has(tIdx + "-" + pIdx + "-" + iIdx)) done++;
        });
      });
      oDone += done;
      oTotal += total;
      return { total: total, done: done };
    });
    return { overallDone: oDone, overallTotal: oTotal, tierStats: stats };
  }, [completed]);

  const overallPct = overallTotal ? Math.round((overallDone / overallTotal) * 100) : 0;
  const patternCount = TIERS.reduce((a, t) => a + t.patterns.length, 0);

  if (loading) {
    return (
      <div className="dsa-root" style={{ minHeight: "400px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <GlobalStyle />
        <span className="font-mono faint" style={{ fontSize: "13px" }}>
          Loading progress…
        </span>
      </div>
    );
  }

  return (
    <div className="dsa-root" style={{ minHeight: "100vh", padding: "28px 16px 60px" }}>
      <GlobalStyle />
      <div style={{ maxWidth: "560px", margin: "0 auto" }}>
        <p className="font-mono eyebrow" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em" }}>
          Striver's A2Z DSA Sheet · reorganized
        </p>
        <h1 className="font-display" style={{ fontSize: "27px", fontWeight: 700, marginTop: "4px", color: "#ECEDF2" }}>
          Priority Roadmap
        </h1>
        <p className="muted" style={{ fontSize: "13.5px", lineHeight: "1.55", marginTop: "8px" }}>
          Tier 0 → Tier 6, top to bottom, is the order to work through. Inside each tier, work the patterns top to bottom too.
        </p>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: "22px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <span className="font-mono" style={{ fontSize: "34px", fontWeight: 700, color: "#ECEDF2", lineHeight: 1 }}>
              {overallPct}%
            </span>
            <p className="font-mono faint" style={{ fontSize: "11px", marginTop: "4px" }}>
              {overallDone} / {overallTotal} solved · {patternCount} patterns · 7 tiers
            </p>
          </div>
          {showResetConfirm ? (
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <button className="confirm-yes" onClick={handleReset} style={{ padding: "6px 10px", fontSize: "12px", fontWeight: 500 }}>
                Clear it
              </button>
              <button className="confirm-cancel" onClick={() => setShowResetConfirm(false)} style={{ padding: "6px 10px", fontSize: "12px" }}>
                Cancel
              </button>
            </div>
          ) : (
            <button
              className="reset-btn"
              onClick={() => setShowResetConfirm(true)}
              style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 12px", fontSize: "11.5px" }}
            >
              <RotateCcw size={12} />
              Reset
            </button>
          )}
        </div>

        <div style={{ display: "flex", height: "9px", width: "100%", gap: "3px", marginTop: "16px" }}>
          {TIERS.map((tier, i) => {
            const s = tierStats[i];
            const pct = s.total ? (s.done / s.total) * 100 : 0;
            return (
              <div key={i} style={{ flex: 1, borderRadius: "999px", overflow: "hidden", background: tier.color + "26" }}>
                <div className="seg-fill" style={{ height: "100%", width: pct + "%", background: tier.color }} />
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: "26px" }}>
          {TIERS.map((tier, tIdx) => (
            <TierCard
              key={tIdx}
              tier={tier}
              tIdx={tIdx}
              completed={completed}
              onToggle={handleToggle}
              expanded={expanded.has(tIdx)}
              onToggleExpand={() => handleToggleExpand(tIdx)}
            />
          ))}
        </div>

        <p className="faint" style={{ fontSize: "12px", lineHeight: "1.6", marginTop: "20px", textAlign: "center" }}>
          1-2 problems a day beats a weekend cram. Progress saves automatically on this device.
          <br />
          Source:{" "}
          <a
            className="credit-link"
            href="https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z"
            target="_blank"
            rel="noopener noreferrer"
          >
            takeuforward.org
          </a>
        </p>
      </div>
    </div>
  );
}
