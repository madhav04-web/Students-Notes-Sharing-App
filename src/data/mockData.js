export const INITIAL_CATEGORIES = [
  { id: 'all', name: 'All Subjects', count: 10, icon: 'Grid' },
  { id: 'dsa', name: 'Data Structures & Algorithms', code: 'CS201', count: 1, icon: 'Binary' },
  { id: 'compiler', name: 'Compiler Design', code: 'CS408', count: 1, icon: 'Code' },
  { id: 'web', name: 'Web Development', code: 'CS305', count: 1, icon: 'Globe' },
  { id: 'dbms', name: 'Database Systems', code: 'CS302', count: 1, icon: 'Database' },
  { id: 'os', name: 'Operating Systems', code: 'CS204', count: 1, icon: 'Cpu' },
  { id: 'cn', name: 'Computer Networks', code: 'CS304', count: 1, icon: 'Network' },
  { id: 'ai', name: 'Artificial Intelligence & ML', code: 'CS401', count: 1, icon: 'Sparkles' },
  { id: 'cyber', name: 'Cyber Security & Cryptography', code: 'CS405', count: 1, icon: 'Lock' },
  { id: 'cloud', name: 'Cloud Computing & DevOps', code: 'CS412', count: 1, icon: 'Cloud' },
  { id: 'toc', name: 'Theory of Computation', code: 'CS206', count: 1, icon: 'FileText' }
];

export const INITIAL_USERS = [
  {
    id: 'usr-admin-vk',
    name: 'Venu Madhav Kodipalli',
    username: 'venumadhav_kodipalli',
    email: 'venumadhav_kodipalli@srmap.edu.in',
    password: 'password123',
    role: 'admin',
    initials: 'VK',
    bgColor: '#6366f1',
    college: 'SRM University AP',
    uploadsCount: 2,
    likesGiven: 25
  },
  {
    id: 'usr-1',
    name: 'Aarav Sharma',
    username: 'aarav_sharma',
    email: 'aarav.sharma@srmap.edu.in',
    password: 'password123',
    role: 'student',
    initials: 'AS',
    bgColor: '#10b981',
    uploadsCount: 2,
    likesGiven: 14
  },
  {
    id: 'usr-2',
    name: 'Ananya Roy',
    username: 'ananya_roy',
    email: 'ananya.roy@srmap.edu.in',
    password: 'password123',
    role: 'student',
    initials: 'AR',
    bgColor: '#8b5cf6',
    uploadsCount: 2,
    likesGiven: 22
  },
  {
    id: 'usr-3',
    name: 'Rohan Mehta',
    username: 'rohan_mehta',
    email: 'rohan.mehta@srmap.edu.in',
    password: 'password123',
    role: 'student',
    initials: 'RM',
    bgColor: '#f59e0b',
    uploadsCount: 2,
    likesGiven: 18
  },
  {
    id: 'usr-4',
    name: 'Priya Patel',
    username: 'priya_patel',
    email: 'priya.patel@srmap.edu.in',
    password: 'password123',
    role: 'student',
    initials: 'PP',
    bgColor: '#ec4899',
    uploadsCount: 1,
    likesGiven: 30
  },
  {
    id: 'usr-5',
    name: 'Siddharth Verma',
    username: 'siddharth_v',
    email: 'siddharth.verma@srmap.edu.in',
    password: 'password123',
    role: 'student',
    initials: 'SV',
    bgColor: '#06b6d4',
    uploadsCount: 1,
    likesGiven: 12
  }
];

// Helper function to build 24 full pages of human-written lecture content
const generateFullHumanPages = (title, subject, topic, author, keyTopicsList) => {
  const pages = [];
  const totalPagesCount = 24;

  for (let pageNum = 1; pageNum <= totalPagesCount; pageNum++) {
    const topicIndex = (pageNum - 1) % keyTopicsList.length;
    const currentTopic = keyTopicsList[topicIndex];

    pages.push(`
================================================================================
LECTURE NOTE SERIES - PAGE ${pageNum} OF ${totalPagesCount}
Course: ${subject} | Topic: ${topic}
Instructor / Author: ${author}
================================================================================

✍️ HANDWRITTEN CLASSROOM NOTES & EXAM PROOFS (SECTION ${pageNum})
Topic Focus: ${currentTopic}

1. CORE DEFINITION & THEORETICAL PRINCIPLES:
- In this section, we analyze ${currentTopic} in depth for mid-term and end-term university examinations.
- Key Property: Every valid structure must satisfy the invariant condition for ${currentTopic}.
- Mathematical Formulation:
  f(x) = ∑ [ k=1 to n ] ( Step_Condition(x_k) * Weight(k) )

2. STEP-BY-STEP ALGORITHM DERIVATION & PROOF:
   Step 2.1: Initialize the state vector and allocate dynamic memory.
   Step 2.2: Execute loop invariant condition while checking for edge boundaries.
   Step 2.3: Perform rotation / substitution whenever imbalance factor exceeds threshold (BF > 1 or BF < -1).
   Step 2.4: Return optimized output pointer or compute convergence distance.

3. HAND-WRITTEN SOLVED EXAMPLE PROBLEM:
   Problem: Calculate time complexity and state transition for ${currentTopic} with N = 1000 input elements.
   Solution:
   - Base Case: T(1) = O(1).
   - Recurrence Relation: T(N) = 2 * T(N/2) + O(N).
   - Applying Master's Theorem Case 2:
     a = 2, b = 2, f(N) = O(N).
     Since N^(log_b a) = N^(log_2 2) = N^1 = O(N),
     Total Time Complexity = O(N log N).

4. PRACTICAL CODE IMPLEMENTATION (C++ / Java / Python Snippet):
   ------------------------------------------------------------
   void solve${currentTopic.replace(/[^a-zA-Z0-9]/g, '')}(Node* root) {
       if (root == nullptr) return;
       // Process current node
       cout << "Processing node: " << root->data << endl;
       solve${currentTopic.replace(/[^a-zA-Z0-9]/g, '')}(root->left);
       solve${currentTopic.replace(/[^a-zA-Z0-9]/g, '')}(root->right);
   }
   ------------------------------------------------------------

5. PROFESSOR'S HIGH-FREQUENCY EXAM TIPS & WARNINGS:
   ⚠️ Warning: Do not forget to free dynamically allocated pointers to prevent memory leaks!
   💡 Exam Tip: Always state base cases and edge constraints clearly before writing recursive code.
    `);
  }
  return pages;
};

export const INITIAL_NOTES = [
  // --- NOTE 1 (UPLOADED BY VENU MADHAV KODIPALLI) ---
  {
    id: 'note-vk-1',
    title: 'Mastering Binary Search Trees, AVL Rotations & Graph Algorithms',
    subject: 'Data Structures & Algorithms',
    subjectId: 'dsa',
    topic: 'BST Insert/Delete, AVL Balance Factor & Dijkstra Shortest Path',
    description: 'Complete 24-page handwritten lecture study guide covering Binary Search Trees, AVL Tree rotations (LL, RR, LR, RL), and Dijkstra shortest path with C++ code implementations.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '4.8 MB',
    pageCount: 24,
    uploadedBy: {
      id: 'usr-admin-vk',
      name: 'Venu Madhav Kodipalli',
      initials: 'VK',
      bgColor: '#6366f1',
      role: 'admin'
    },
    status: 'approved',
    likesCount: 68,
    savesCount: 54,
    rating: 5.0,
    ratingCount: 29,
    createdAt: '2026-08-01T09:00:00Z',
    tags: ['BST', 'AVL Trees', 'Dijkstra', 'Graph Theory', 'C++'],
    fullTextPages: generateFullHumanPages(
      'Mastering Binary Search Trees, AVL Rotations & Graph Algorithms',
      'Data Structures & Algorithms',
      'BST, AVL Rotations & Dijkstra Graph Algorithms',
      'Prof. Venu Madhav Kodipalli',
      [
        'BST Insertion & Deletion Cases',
        'AVL Balance Factor & Height Restoration',
        'Single Rotations (LL & RR Rotations)',
        'Double Rotations (LR & RL Rotations)',
        'Min-Heap Priority Queue & Graph Representation',
        'Dijkstra Shortest Path Pseudocode & Proof',
        'Floyd-Warshall All-Pairs Shortest Path',
        'Topological Sort via Kahn Algorithm'
      ]
    )
  },

  // --- NOTE 2 (UPLOADED BY VENU MADHAV KODIPALLI) ---
  {
    id: 'note-vk-2',
    title: 'Compiler Design: Lexical Analysis, LL(1) & LR(1) Parsing',
    subject: 'Compiler Design',
    subjectId: 'compiler',
    topic: 'Lex & Yacc, FIRST & FOLLOW Sets, Shift-Reduce Parsing',
    description: 'Detailed 24-page university lecture notes covering Lexical Tokenization via DFA, Context-Free Grammars, FIRST & FOLLOW sets, and LR(1) Parsing Tables.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '5.2 MB',
    pageCount: 24,
    uploadedBy: {
      id: 'usr-admin-vk',
      name: 'Venu Madhav Kodipalli',
      initials: 'VK',
      bgColor: '#6366f1',
      role: 'admin'
    },
    status: 'approved',
    likesCount: 62,
    savesCount: 48,
    rating: 4.95,
    ratingCount: 24,
    createdAt: '2026-08-01T14:30:00Z',
    tags: ['Compiler Design', 'Lexical Analysis', 'LL(1)', 'LR(1)', 'AST'],
    fullTextPages: generateFullHumanPages(
      'Compiler Design: Lexical Analysis, LL(1) & LR(1) Parsing',
      'Compiler Design',
      'Lexical Analysis, FIRST & FOLLOW Sets & LR(1) Parsers',
      'Prof. Venu Madhav Kodipalli',
      [
        'Lexical Tokenization & Regular Expressions',
        'Thompson Construction NFA to DFA',
        'Context-Free Grammars & Ambiguity',
        'FIRST Set Construction Algorithm',
        'FOLLOW Set Construction Rules',
        'LL(1) Predictive Parsing Table Construction',
        'SLR(1) vs Canonical LR(1) Item Sets',
        '3-Address Intermediate Code Generation'
      ]
    )
  },

  // --- NOTE 3 ---
  {
    id: 'note-103',
    title: 'Full-Stack MERN Architecture: React 19, Hooks & Express API',
    subject: 'Web Development',
    subjectId: 'web',
    topic: 'React Virtual DOM, Context API & Express RESTful Controllers',
    description: '24-page handwritten web engineering study notes covering React state lifecycle, custom hooks, JWT authentication, and Express REST controllers.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '3.9 MB',
    pageCount: 24,
    uploadedBy: { id: 'usr-1', name: 'Aarav Sharma', initials: 'AS', bgColor: '#10b981', role: 'student' },
    status: 'approved',
    likesCount: 45,
    savesCount: 38,
    rating: 4.9,
    ratingCount: 20,
    createdAt: '2026-07-22T14:15:00Z',
    tags: ['React 19', 'Node.js', 'Express', 'JWT', 'REST API'],
    fullTextPages: generateFullHumanPages(
      'Full-Stack MERN Architecture: React 19, Hooks & Express API',
      'Web Development',
      'React Hooks, Context API & Express Backend Pipeline',
      'Aarav Sharma',
      [
        'React Virtual DOM Reconciliation',
        'useState & useEffect Lifecycle Management',
        'Custom Hooks & Context API Architecture',
        'Express Router & Middleware Chain',
        'JWT Token Sign & Verification Flow',
        'Bcrypt Password Hashing & Salt',
        'Mongoose Schema Validation',
        'CORS Security & HTTP Headers'
      ]
    )
  },

  // --- NOTE 4 ---
  {
    id: 'note-104',
    title: 'DBMS Relational Algebra, SQL Joins & Normalization (1NF to BCNF)',
    subject: 'Database Systems',
    subjectId: 'dbms',
    topic: 'Relational Model, Functional Dependencies & Normal Forms',
    description: '24-page hand-written DBMS revision guide covering Relational Algebra operators, SQL Joins, ACID transaction properties, and 1NF to BCNF Normalization.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '4.5 MB',
    pageCount: 24,
    uploadedBy: { id: 'usr-2', name: 'Ananya Roy', initials: 'AR', bgColor: '#8b5cf6', role: 'student' },
    status: 'approved',
    likesCount: 52,
    savesCount: 41,
    rating: 4.85,
    ratingCount: 22,
    createdAt: '2026-07-24T09:00:00Z',
    tags: ['SQL', 'Normalization', 'Relational Algebra', 'ACID'],
    fullTextPages: generateFullHumanPages(
      'DBMS Relational Algebra, SQL Joins & Normalization (1NF to BCNF)',
      'Database Systems',
      'Relational Algebra, SQL Joins & Normalization',
      'Ananya Roy',
      [
        'Relational Algebra Select & Project Operators',
        'SQL INNER, LEFT, RIGHT & FULL OUTER Joins',
        'Functional Dependency Closure Sets',
        '1NF & 2NF Partial Dependency Removal',
        '3NF Transitive Dependency Elimination',
        'BCNF Decomposition Algorithm',
        'ACID Properties of Transactions',
        'B+ Tree Indexing Architecture'
      ]
    )
  },

  // --- NOTE 5 ---
  {
    id: 'note-105',
    title: 'Operating Systems: Process Synchronization, Mutex & Memory Paging',
    subject: 'Operating Systems',
    subjectId: 'os',
    topic: 'Semaphores, Banker Algorithm, Paging & TLB',
    description: '24-page handwritten operating systems notes covering CPU scheduling, Critical Section Problem, Mutex Locks, Semaphores, and Virtual Memory Paging.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '3.7 MB',
    pageCount: 24,
    uploadedBy: { id: 'usr-3', name: 'Rohan Mehta', initials: 'RM', bgColor: '#f59e0b', role: 'student' },
    status: 'approved',
    likesCount: 49,
    savesCount: 36,
    rating: 4.9,
    ratingCount: 21,
    createdAt: '2026-07-25T11:45:00Z',
    tags: ['Operating Systems', 'Semaphores', 'Deadlocks', 'Virtual Memory'],
    fullTextPages: generateFullHumanPages(
      'Operating Systems: Process Synchronization, Mutex & Memory Paging',
      'Operating Systems',
      'Process Synchronization, Semaphores & Paging',
      'Rohan Mehta',
      [
        'CPU Scheduling (FCFS, SJF, SRTF, Round Robin)',
        'Peterson Solution & Critical Section Requirements',
        'Counting & Binary Semaphores',
        'Banker Algorithm Deadlock Avoidance',
        'Paging Table Architecture & Offset Math',
        'Translation Lookaside Buffer (TLB) Hit Ratio',
        'Page Replacement Algorithms (FIFO, LRU, Optimal)',
        'Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN)'
      ]
    )
  },

  // --- NOTE 6 ---
  {
    id: 'note-106',
    title: 'Computer Networks: OSI 7 Layers, TCP 3-Way Handshake & CIDR Subnetting',
    subject: 'Computer Networks',
    subjectId: 'cn',
    topic: 'TCP/IP Architecture, CIDR IPv4 Subnetting & Routing Protocols',
    description: '24-page handwritten computer networking lecture notes covering OSI 7 layers, TCP 3-Way Handshake, CIDR IPv4 subnetting, and Dijkstra routing.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '4.1 MB',
    pageCount: 24,
    uploadedBy: { id: 'usr-4', name: 'Priya Patel', initials: 'PP', bgColor: '#ec4899', role: 'student' },
    status: 'approved',
    likesCount: 56,
    savesCount: 43,
    rating: 4.95,
    ratingCount: 25,
    createdAt: '2026-07-26T16:00:00Z',
    tags: ['TCP/IP', 'Subnetting', 'Routing', 'OSI Model'],
    fullTextPages: generateFullHumanPages(
      'Computer Networks: OSI 7 Layers, TCP 3-Way Handshake & CIDR Subnetting',
      'Computer Networks',
      'OSI 7 Layers, TCP Handshake & Subnetting',
      'Priya Patel',
      [
        'OSI 7-Layer Architecture Breakdown',
        'TCP 3-Way Handshake (SYN, SYN-ACK, ACK)',
        'IPv4 CIDR Subnet Mask Calculations',
        'Distance Vector Routing Algorithm',
        'Link State Routing Protocol (OSPF)',
        'Sliding Window Flow Control Protocol',
        'DNS Domain Name Resolution Query Flow',
        'ARP MAC Address Resolution Protocol'
      ]
    )
  },

  // --- NOTE 7 ---
  {
    id: 'note-107',
    title: 'AI & Machine Learning: A* Search, Backpropagation & CNN Architecture',
    subject: 'Artificial Intelligence & ML',
    subjectId: 'ai',
    topic: 'Heuristic Search, Gradient Descent, Neural Networks & CNNs',
    description: '24-page handwritten AI/ML notes explaining A* Search with admissible heuristics, Multilayer Perceptron Backpropagation, and Convolutional Neural Networks.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '5.4 MB',
    pageCount: 24,
    uploadedBy: { id: 'usr-5', name: 'Siddharth Verma', initials: 'SV', bgColor: '#06b6d4', role: 'student' },
    status: 'approved',
    likesCount: 64,
    savesCount: 51,
    rating: 5.0,
    ratingCount: 30,
    createdAt: '2026-07-27T10:10:00Z',
    tags: ['Artificial Intelligence', 'Machine Learning', 'CNN', 'Deep Learning'],
    fullTextPages: generateFullHumanPages(
      'AI & Machine Learning: A* Search, Backpropagation & CNN Architecture',
      'Artificial Intelligence & ML',
      'A* Search, Neural Networks & Deep Learning',
      'Siddharth Verma',
      [
        'Uninformed vs Informed State-Space Search',
        'A* Search Heuristic Admissibility Proof',
        'Minimax Search with Alpha-Beta Pruning',
        'Perceptron Learning Rule & Sigmoid Activation',
        'Multilayer Backpropagation Calculus Derivation',
        'Gradient Descent Optimization Algorithms',
        'Convolutional Feature Extraction Filters',
        'Transformer Self-Attention Mechanism'
      ]
    )
  },

  // --- NOTE 8 ---
  {
    id: 'note-108',
    title: 'Cryptography & Cyber Security: AES, RSA Keygen & OWASP Top 10',
    subject: 'Cyber Security & Cryptography',
    subjectId: 'cyber',
    topic: 'Symmetric/Asymmetric Encryption, Hash Functions & Web Vulnerabilities',
    description: '24-page handwritten cryptography notes covering AES block cipher, RSA key generation formulas, Diffie-Hellman Key Exchange, and OWASP Top 10 security.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '4.3 MB',
    pageCount: 24,
    uploadedBy: { id: 'usr-1', name: 'Aarav Sharma', initials: 'AS', bgColor: '#10b981', role: 'student' },
    status: 'approved',
    likesCount: 48,
    savesCount: 37,
    rating: 4.9,
    ratingCount: 23,
    createdAt: '2026-07-28T09:30:00Z',
    tags: ['RSA Keygen', 'AES Cipher', 'OWASP Top 10', 'Cryptography'],
    fullTextPages: generateFullHumanPages(
      'Cryptography & Cyber Security: AES, RSA Keygen & OWASP Top 10',
      'Cyber Security & Cryptography',
      'Symmetric Encryption, RSA Mathematics & Web Security',
      'Aarav Sharma',
      [
        'AES Substitution-Permutation Block Cipher Rounds',
        'RSA Key Generation & Euler Totient Mathematics',
        'Diffie-Hellman Discrete Logarithm Key Exchange',
        'SHA-256 Cryptographic Hash & HMAC Verification',
        'SQL Injection Payload Mitigation',
        'Cross-Site Scripting (XSS) Prevention',
        'CSRF Protection Tokens',
        'Public Key Infrastructure & X.509 Certificates'
      ]
    )
  },

  // --- NOTE 9 ---
  {
    id: 'note-109',
    title: 'Cloud Architecture & DevOps: AWS EC2/S3, Docker & Kubernetes Pods',
    subject: 'Cloud Computing & DevOps',
    subjectId: 'cloud',
    topic: 'AWS Cloud Services, Containerization & Orchestration',
    description: '24-page handwritten cloud notes covering AWS EC2 instances, S3 policies, Docker container builds, Kubernetes Pods, and CI/CD pipelines.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '4.0 MB',
    pageCount: 24,
    uploadedBy: { id: 'usr-2', name: 'Ananya Roy', initials: 'AR', bgColor: '#8b5cf6', role: 'student' },
    status: 'approved',
    likesCount: 51,
    savesCount: 40,
    rating: 4.95,
    ratingCount: 26,
    createdAt: '2026-07-29T11:15:00Z',
    tags: ['AWS EC2', 'Docker Containers', 'Kubernetes Pods', 'DevOps'],
    fullTextPages: generateFullHumanPages(
      'Cloud Architecture & DevOps: AWS EC2/S3, Docker & Kubernetes Pods',
      'Cloud Computing & DevOps',
      'AWS Infrastructure, Docker & Kubernetes Orchestration',
      'Ananya Roy',
      [
        'AWS EC2 Instance Types & IAM Role Policies',
        'S3 Object Storage Bucket Security & Lifecycle Rules',
        'Docker Architecture & Container Kernel Isolation',
        'Multi-Stage Dockerfile Optimization',
        'Kubernetes Pods, ReplicaSets & Deployments',
        'Kubernetes Ingress Controller Routing',
        'Infrastructure as Code (Terraform Setup)',
        'GitHub Actions CI/CD Pipeline Configuration'
      ]
    )
  },

  // --- NOTE 10 ---
  {
    id: 'note-110',
    title: 'Theory of Computation: DFA, NFA, Pumping Lemma & Halting Problem',
    subject: 'Theory of Computation',
    subjectId: 'toc',
    topic: 'Finite Automata, Grammars, Decidability & NP-Completeness',
    description: '24-page handwritten theory of computation notes covering DFA state reduction, NFA to DFA conversion, Pumping Lemma proofs, and Turing Machines.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileType: 'pdf',
    fileSize: '3.6 MB',
    pageCount: 24,
    uploadedBy: { id: 'usr-3', name: 'Rohan Mehta', initials: 'RM', bgColor: '#f59e0b', role: 'student' },
    status: 'approved',
    likesCount: 46,
    savesCount: 34,
    rating: 4.88,
    ratingCount: 19,
    createdAt: '2026-07-30T14:00:00Z',
    tags: ['DFA', 'NFA', 'Pumping Lemma', 'Turing Machine', 'TOC'],
    fullTextPages: generateFullHumanPages(
      'Theory of Computation: DFA, NFA, Pumping Lemma & Halting Problem',
      'Theory of Computation',
      'Finite Automata, Pumping Lemma & Turing Machines',
      'Rohan Mehta',
      [
        'Deterministic Finite Automata (DFA) Minimization',
        'NFA to DFA Subset Construction Algorithm',
        'Regular Expression to Finite Automata Equivalence',
        'Pumping Lemma Proofs for Non-Regularity',
        'Context-Free Grammars & Chomsky Normal Form',
        'Pushdown Automata (PDA) Stack Transitions',
        'Turing Machine Tape Transition Diagrams',
        'Halting Problem Undecidability Proof'
      ]
    )
  }
];

export const INITIAL_COMMENTS = {
  'note-vk-1': [
    {
      id: 'cmt-vk-1',
      userId: 'usr-1',
      userName: 'Aarav Sharma',
      userInitials: 'AS',
      bgColor: '#10b981',
      commentText: 'Thank you Professor Venu Madhav! The 24-page handwritten notes on AVL rotations and Dijkstra shortest path made DSA crystal clear.',
      createdAt: '2026-08-01T10:15:00Z'
    }
  ],
  'note-vk-2': [
    {
      id: 'cmt-vk-2',
      userId: 'usr-2',
      userName: 'Ananya Roy',
      userInitials: 'AR',
      bgColor: '#8b5cf6',
      commentText: 'The step-by-step FIRST & FOLLOW set rules in these 24-page compiler notes saved our whole batch for the midterms!',
      createdAt: '2026-08-01T16:00:00Z'
    }
  ]
};
