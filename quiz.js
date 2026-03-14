/**
 * ==============================================
 * INTERACTIVE QUIZ APPLICATION
 * CSE 310 - JavaScript Language Module
 * Author: OSUAGWU PRINCE HENRY
 * Date: March 14, 2026
 * 
 * FEATURES:
 * - Exit anytime (type 'exit')
 * - Restart anytime (type 'restart')
 * - Help menu (type 'help')
 * - 15 JavaScript questions
 * - Score tracking
 * - Category analysis
 * ==============================================
 */

// ========== MODULE IMPORTS ==========
const readline = require('readline');

// ========== READLINE INTERFACE SETUP ==========
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ========== QUESTION BANK ==========
const questionBank = [
    {
        id: 1,
        question: "What is the correct way to declare a variable in JavaScript?",
        options: ["A. var myVariable;", "B. variable myVariable;", "C. v myVariable;", "D. let myVariable;"],
        correct: "A",
        category: "JavaScript Basics"
    },
    {
        id: 2,
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["A. String", "B. Boolean", "C. Float", "D. Number"],
        correct: "C",
        category: "JavaScript Basics"
    },
    {
        id: 3,
        question: "What will console.log(typeof []) output?",
        options: ["A. array", "B. object", "C. undefined", "D. null"],
        correct: "B",
        category: "Data Types"
    },
    {
        id: 4,
        question: "Which method adds an element to the end of an array?",
        options: ["A. push()", "B. pop()", "C. shift()", "D. unshift()"],
        correct: "A",
        category: "Arrays"
    },
    {
        id: 5,
        question: "What is the output of 2 + '2' in JavaScript?",
        options: ["A. 4", "B. '22'", "C. 22", "D. Error"],
        correct: "B",
        category: "Type Coercion"
    },
    {
        id: 6,
        question: "Which keyword is used to define a constant in JavaScript?",
        options: ["A. var", "B. let", "C. const", "D. constant"],
        correct: "C",
        category: "Variables"
    },
    {
        id: 7,
        question: "What does the === operator check?",
        options: [
            "A. Value only", 
            "B. Type only", 
            "C. Value and type", 
            "D. Memory reference"
        ],
        correct: "C",
        category: "Operators"
    },
    {
        id: 8,
        question: "Which function is used to parse a string to an integer?",
        options: ["A. parseInt()", "B. parseInteger()", "C. toInteger()", "D. Number.parseInt()"],
        correct: "A",
        category: "Functions"
    },
    {
        id: 9,
        question: "What is a closure in JavaScript?",
        options: [
            "A. A way to close the browser", 
            "B. A function with access to its outer scope", 
            "C. A type of loop", 
            "D. An error handling method"
        ],
        correct: "B",
        category: "Advanced Concepts"
    },
    {
        id: 10,
        question: "Which symbol is used for single-line comments?",
        options: ["A. <!-- -->", "B. //", "C. /* */", "D. #"],
        correct: "B",
        category: "Syntax"
    },
    {
        id: 11,
        question: "What will this code return: Boolean('false')?",
        options: ["A. true", "B. false", "C. undefined", "D. null"],
        correct: "A",
        category: "Type Conversion"
    },
    {
        id: 12,
        question: "Which method removes the last element from an array?",
        options: ["A. pop()", "B. push()", "C. shift()", "D. unshift()"],
        correct: "A",
        category: "Arrays"
    },
    {
        id: 13,
        question: "What is the purpose of the 'this' keyword?",
        options: [
            "A. To refer to the current object", 
            "B. To create a new object", 
            "C. To delete an object", 
            "D. To copy an object"
        ],
        correct: "A",
        category: "Objects"
    },
    {
        id: 14,
        question: "Which of the following is a loop structure in JavaScript?",
        options: ["A. if-else", "B. forEach", "C. for", "D. try-catch"],
        correct: "C",
        category: "Control Flow"
    },
    {
        id: 15,
        question: "What does JSON stand for?",
        options: [
            "A. JavaScript Object Notation", 
            "B. Java Standard Object Network", 
            "C. JavaScript Oriented Navigation", 
            "D. Java Source Open Notation"
        ],
        correct: "A",
        category: "Data Formats"
    }
];

// ========== GAME STATE ==========
const gameState = {
    playerName: '',
    score: 0,
    totalQuestions: questionBank.length,
    currentQuestionIndex: 0,
    answers: [],
    startTime: null,
    endTime: null,
    isActive: true
};

// ========== UTILITY FUNCTIONS ==========

/**
 * Clears the console for better readability
 */
const clearScreen = () => {
    console.clear();
};

/**
 * Displays a separator line
 */
const showSeparator = (char = '=', length = 50) => {
    console.log(char.repeat(length));
};

/**
 * Pauses execution for better user experience
 * @param {number} ms - Milliseconds to pause
 */
const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Displays available commands
 */
const showHelp = () => {
    console.log('\n📋 AVAILABLE COMMANDS:');
    console.log('   • Type A, B, C, or D - Answer current question');
    console.log('   • Type "exit" - Exit the quiz immediately');
    console.log('   • Type "restart" - Restart the quiz from beginning');
    console.log('   • Type "help" - Show this help menu');
    console.log('   • Type "score" - Show current score\n');
};

// ========== CORE FUNCTIONS ==========

/**
 * Resets game state for restart
 */
const resetGame = () => {
    gameState.score = 0;
    gameState.currentQuestionIndex = 0;
    gameState.answers = [];
    gameState.startTime = new Date();
    gameState.endTime = null;
    gameState.isActive = true;
    
    clearScreen();
    console.log('🔄 RESTARTING QUIZ...\n');
    sleep(1000).then(() => {
        showQuizInstructions();
        askQuestion();
    });
};

/**
 * Exits the quiz
 */
const exitQuiz = () => {
    gameState.isActive = false;
    clearScreen();
    showSeparator();
    console.log('👋 QUIZ EXITED');
    showSeparator();
    
    if (gameState.answers.length > 0) {
        console.log(`\n📊 You answered ${gameState.answers.length} questions`);
        console.log(`✅ Correct answers: ${gameState.score}`);
        console.log(`❌ Incorrect answers: ${gameState.answers.length - gameState.score}`);
    }
    
    console.log('\nThank you for playing!\n');
    
    rl.question('🔄 Would you like to start a new quiz? (yes/no): ', (answer) => {
        if (answer.toLowerCase().startsWith('y')) {
            resetGame();
        } else {
            console.log('\n👋 Goodbye!\n');
            rl.close();
        }
    });
};

/**
 * Shows quiz instructions
 */
const showQuizInstructions = () => {
    console.log('\n📌 QUIZ INSTRUCTIONS:');
    console.log('   • Answer each question by typing A, B, C, or D');
    console.log('   • Type "help" at any time to see commands');
    console.log('   • Type "exit" to quit the quiz');
    console.log('   • Type "restart" to start over');
    console.log('   • Type "score" to check your current score\n');
    showSeparator('-', 40);
};

/**
 * Displays welcome screen and gets player name
 */
const welcomeScreen = () => {
    clearScreen();
    showSeparator();
    console.log('🎯 WELCOME TO THE JAVASCRIPT QUIZ APPLICATION 🎯');
    showSeparator();
    console.log('\n📋 Quiz Information:');
    console.log(`   • Total Questions: ${questionBank.length}`);
    console.log('   • Categories: JavaScript Basics, Arrays, Objects, Advanced Concepts');
    console.log('   • Format: Multiple choice (A, B, C, D)');
    console.log('   • NEW: Type "exit" anytime to quit');
    console.log('   • NEW: Type "restart" anytime to start over\n');
    
    showHelp();
    
    rl.question('👤 Please enter your name: ', (name) => {
        gameState.playerName = name.trim() || 'Player';
        gameState.startTime = new Date();
        console.log(`\n✨ Welcome, ${gameState.playerName}! Let's begin...\n`);
        showQuizInstructions();
        sleep(2000).then(() => {
            clearScreen();
            askQuestion();
        });
    });
};

/**
 * Displays current score
 */
const showCurrentScore = () => {
    console.log(`\n📊 CURRENT SCORE: ${gameState.score}/${gameState.currentQuestionIndex}`);
    console.log(`   Questions completed: ${gameState.currentQuestionIndex} of ${gameState.totalQuestions}`);
};

/**
 * Starts the quiz
 */
const startQuiz = () => {
    clearScreen();
    showSeparator('-');
    console.log('🎮 QUIZ STARTED - Good luck!');
    showSeparator('-');
    askQuestion();
};

/**
 * Displays current question and gets user answer
 */
const askQuestion = () => {
    if (!gameState.isActive) return;
    
    if (gameState.currentQuestionIndex >= gameState.totalQuestions) {
        endQuiz();
        return;
    }
    
    const q = questionBank[gameState.currentQuestionIndex];
    
    console.log(`\n📝 Question ${gameState.currentQuestionIndex + 1} of ${gameState.totalQuestions}`);
    console.log(`🏷️  Category: ${q.category}`);
    console.log(`📊 Score: ${gameState.score}/${gameState.currentQuestionIndex}`);
    showSeparator('-', 40);
    console.log(`❓ ${q.question}\n`);
    
    q.options.forEach(option => console.log(`   ${option}`));
    
    console.log('\n' + '-'.repeat(40));
    console.log('💡 Type "help" for commands | "exit" to quit | "restart" to start over');
    console.log('-'.repeat(40));
    
    rl.question('🔤 Your answer: ', (answer) => {
        processAnswer(answer, q);
    });
};

/**
 * Processes user answer and provides feedback
 * @param {string} answer - User's answer
 * @param {object} question - Current question object
 */
const processAnswer = (answer, question) => {
    const formattedAnswer = answer.trim().toLowerCase();
    
    // Check for commands first
    if (formattedAnswer === 'exit') {
        exitQuiz();
        return;
    }
    
    if (formattedAnswer === 'restart') {
        resetGame();
        return;
    }
    
    if (formattedAnswer === 'help') {
        showHelp();
        console.log('\n🔄 Returning to question...\n');
        sleep(1500).then(() => {
            askQuestion();
        });
        return;
    }
    
    if (formattedAnswer === 'score') {
        showCurrentScore();
        console.log('\n🔄 Returning to question...\n');
        sleep(1500).then(() => {
            askQuestion();
        });
        return;
    }
    
    // Validate input for A, B, C, D
    if (!['a', 'b', 'c', 'd'].includes(formattedAnswer)) {
        console.log('\n⚠️  Invalid input! Please enter:');
        console.log('   • A, B, C, or D to answer');
        console.log('   • "help" for commands');
        console.log('   • "exit" to quit');
        console.log('   • "restart" to start over\n');
        
        sleep(2000).then(() => {
            askQuestion();
        });
        return;
    }
    
    const answerUpper = formattedAnswer.toUpperCase();
    const isCorrect = answerUpper === question.correct;
    
    // Clear screen for next question
    clearScreen();
    
    // Show feedback
    if (isCorrect) {
        gameState.score++;
        console.log('\n✅ CORRECT! Great job! 🎉');
    } else {
        console.log(`\n❌ INCORRECT! The correct answer was ${question.correct}`);
        console.log(`   You answered: ${answerUpper}`);
    }
    
    // Show explanation for some questions (optional)
    if (!isCorrect && question.id === 5) {
        console.log('   💡 Explanation: In JavaScript, + with a string converts numbers to strings');
    }
    
    // Store answer
    gameState.answers.push({
        questionId: question.id,
        userAnswer: answerUpper,
        correct: isCorrect,
        question: question.question
    });
    
    // Show progress
    console.log(`\n📊 Score: ${gameState.score}/${gameState.currentQuestionIndex + 1}`);
    gameState.currentQuestionIndex++;
    
    // Next question after pause
    sleep(2000).then(() => {
        askQuestion();
    });
};

/**
 * Ends quiz and displays final results
 */
const endQuiz = () => {
    gameState.endTime = new Date();
    const timeSpent = Math.round((gameState.endTime - gameState.startTime) / 1000);
    const minutes = Math.floor(timeSpent / 60);
    const seconds = timeSpent % 60;
    const percentage = ((gameState.score / gameState.totalQuestions) * 100).toFixed(1);
    
    clearScreen();
    showSeparator('=', 60);
    console.log('🏆 QUIZ COMPLETED - FINAL RESULTS 🏆');
    showSeparator('=', 60);
    
    console.log(`\n👤 Player: ${gameState.playerName}`);
    console.log(`⏱️  Time: ${minutes}m ${seconds}s`);
    console.log(`📊 Final Score: ${gameState.score}/${gameState.totalQuestions} (${percentage}%)`);
    
    // Performance message
    console.log('\n📈 Performance Analysis:');
    if (percentage >= 90) console.log('   🌟 EXCELLENT! JavaScript Master!');
    else if (percentage >= 70) console.log('   👍 GOOD JOB! Solid understanding!');
    else if (percentage >= 50) console.log('   📚 FAIR SCORE! Keep practicing!');
    else console.log('   💪 KEEP LEARNING! Practice makes perfect!');
    
    // Category breakdown
    console.log('\n📋 Category Performance:');
    const categories = [...new Set(questionBank.map(q => q.category))];
    categories.forEach(category => {
        const catQuestions = questionBank.filter(q => q.category === category);
        const catCorrect = gameState.answers.filter((ans, idx) => 
            ans.correct && questionBank[idx].category === category
        ).length;
        console.log(`   • ${category}: ${catCorrect}/${catQuestions.length}`);
    });
    
    // Show incorrect answers for learning
    const incorrectAnswers = gameState.answers.filter(ans => !ans.correct);
    if (incorrectAnswers.length > 0) {
        console.log('\n📚 Questions to Review:');
        incorrectAnswers.forEach(ans => {
            const question = questionBank.find(q => q.id === ans.questionId);
            console.log(`   • ${question.question}`);
            console.log(`     Your answer: ${ans.userAnswer}, Correct: ${question.correct}`);
        });
    }
    
    showSeparator('=', 60);
    askReplay();
};

/**
 * Asks if player wants to play again
 */
const askReplay = () => {
    rl.question('\n🔄 Would you like to play again? (yes/no): ', (answer) => {
        if (answer.toLowerCase().startsWith('y')) {
            resetGame();
        } else {
            console.log('\n👋 Thanks for playing! Goodbye!\n');
            rl.close();
        }
    });
};

// ========== APPLICATION START ==========
welcomeScreen();

// Handle application exit (Ctrl+C)
rl.on('SIGINT', () => {
    console.log('\n\n👋 Received exit command. Goodbye!\n');
    process.exit(0);
});

rl.on('close', () => {
    console.log('\n👋 Application closed. Goodbye!\n');
    process.exit(0);
});