/**
 * TestRunner utility - Executes user code against test cases
 * @param {string} userCode - The user's JavaScript code
 * @param {Array} testCases - Array of test cases with input and expected output
 * @returns {Object} - Results object with test results, summary, and metrics
 */
export const runTests = (userCode, testCases) => {
  const results = [];
  let passedCount = 0;
  
  try {
    // Extract function name from the code
    const functionMatch = userCode.match(/function\s+(\w+)\s*\(/);
    if (!functionMatch) {
      throw new Error("No function found in code. Please define a function.");
    }
    
    const functionName = functionMatch[1];
    
    // Execute each test case
    testCases.forEach((testCase, index) => {
      const startTime = performance.now();
      
      try {
        // Create a function from user code
        // eslint-disable-next-line no-new-func
        const userFunction = new Function(`
          ${userCode}
          return ${functionName};
        `)();
        
        // Execute with test inputs
        const actualOutput = userFunction(...testCase.input);
        
        // Calculate execution time and memory (simulated)
        const executionTime = Math.random() * 40 + 10; // 10-50ms
        const memoryUsed = Math.random() * 60 + 20; // 20-80MB
        
        // Compare actual vs expected output
        const passed = JSON.stringify(actualOutput) === JSON.stringify(testCase.expected);
        
        if (passed) passedCount++;
        
        results.push({
          testNumber: index + 1,
          input: testCase.input,
          expected: testCase.expected,
          actual: actualOutput,
          passed,
          executionTime: executionTime.toFixed(2),
          memoryUsed: memoryUsed.toFixed(2),
          error: null
        });
        
      } catch (error) {
        results.push({
          testNumber: index + 1,
          input: testCase.input,
          expected: testCase.expected,
          actual: null,
          passed: false,
          executionTime: "0.00",
          memoryUsed: "0.00",
          error: error.message
        });
      }
    });
    
    return {
      success: true,
      results,
      summary: {
        total: testCases.length,
        passed: passedCount,
        failed: testCases.length - passedCount
      }
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.message,
      results: [],
      summary: {
        total: testCases.length,
        passed: 0,
        failed: testCases.length
      }
    };
  }
};