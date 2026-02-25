import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ChevronDown, ChevronUp, Clock, MemoryStick } from 'lucide-react';

const ResultsPanel = ({ results, summary }) => {
  const [expandedTests, setExpandedTests] = useState([]);
  
  const toggleExpand = (testNumber) => {
    setExpandedTests(prev => 
      prev.includes(testNumber) 
        ? prev.filter(n => n !== testNumber)
        : [...prev, testNumber]
    );
  };
  
  if (!results || results.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>Run your code to see test results</p>
      </div>
    );
  }
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full overflow-y-auto"
    >
      {/* Summary */}
      <div className="sticky top-0 bg-[#0a0e27] border-b border-gray-800 p-4 z-10">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Test Results</h3>
          <div className="flex items-center space-x-2">
            <span className={`text-sm font-medium ${
              summary.passed === summary.total ? 'text-emerald-500' : 'text-red-500'
            }`}>
              {summary.passed}/{summary.total} Tests Passed
            </span>
          </div>
        </div>
      </div>
      
      {/* Test Cases */}
      <div className="p-4 space-y-3">
        <AnimatePresence>
          {results.map((result, index) => (
            <motion.div
              key={result.testNumber}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`border rounded-lg overflow-hidden transition-all ${
                result.passed 
                  ? 'border-emerald-500/30 bg-emerald-500/5' 
                  : 'border-red-500/30 bg-red-500/5'
              }`}
            >
              <button
                onClick={() => toggleExpand(result.testNumber)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-800/30 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  {result.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-500" />
                  )}
                  <span className="font-medium text-white">
                    Test Case {result.testNumber}
                  </span>
                  {result.error && (
                    <span className="text-xs text-red-400 bg-red-900/30 px-2 py-1 rounded">
                      Runtime Error
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <Clock className="h-3 w-3" />
                    <span>{result.executionTime}ms</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <MemoryStick className="h-3 w-3" />
                    <span>{result.memoryUsed}MB</span>
                  </div>
                  {expandedTests.includes(result.testNumber) ? (
                    <ChevronUp className="h-4 w-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  )}
                </div>
              </button>
              
              <AnimatePresence>
                {expandedTests.includes(result.testNumber) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-gray-800"
                  >
                    <div className="p-4 space-y-3 bg-gray-900/30">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Input:</p>
                        <pre className="text-sm text-gray-300 bg-gray-900 p-2 rounded overflow-x-auto">
                          {JSON.stringify(result.input, null, 2)}
                        </pre>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Expected Output:</p>
                        <pre className="text-sm text-emerald-400 bg-gray-900 p-2 rounded overflow-x-auto">
                          {JSON.stringify(result.expected, null, 2)}
                        </pre>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Actual Output:</p>
                        <pre className={`text-sm bg-gray-900 p-2 rounded overflow-x-auto ${
                          result.passed ? 'text-emerald-400' : 'text-red-400'
                        }`}>
                          {result.error 
                            ? result.error 
                            : JSON.stringify(result.actual, null, 2)
                          }
                        </pre>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ResultsPanel;