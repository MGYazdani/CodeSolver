import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Send, ChevronLeft, List } from 'lucide-react';
import Header from '@/components/Header';
import CodeEditor from '@/components/CodeEditor';
import ResultsPanel from '@/components/ResultsPanel';
import { problemsData } from '@/data/problemsData';
import { runTests } from '@/utils/TestRunner';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const CodeEditorPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const problem = problemsData.find(p => p.id === parseInt(id));
  
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [testResults, setTestResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showDescription, setShowDescription] = useState(true);
  
  useEffect(() => {
    if (problem) {
      setCode(problem.boilerplate);
    }
  }, [problem]);
  
  if (!problem) {
    return (
      <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Problem Not Found</h2>
          <p className="text-gray-400 mb-4">The problem you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/')}>Back to Problems</Button>
        </div>
      </div>
    );
  }
  
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-emerald-500';
      case 'Medium':
        return 'text-amber-500';
      case 'Hard':
        return 'text-red-500';
      default:
        return 'text-gray-400';
    }
  };
  
  const handleRunCode = async () => {
    if (!code.trim()) {
      toast({
        title: "Error",
        description: "Please write some code first",
        variant: "destructive"
      });
      return;
    }
    
    setIsRunning(true);
    
    try {
      // Simulate loading
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const results = runTests(code, problem.testCases);
      
      if (!results.success) {
        toast({
          title: "Compilation Error",
          description: results.error,
          variant: "destructive"
        });
        setTestResults(null);
      } else {
        setTestResults(results);
        
        if (results.summary.passed === results.summary.total) {
          toast({
            title: "All Tests Passed! 🎉",
            description: `${results.summary.passed}/${results.summary.total} test cases passed`,
          });
        } else {
          toast({
            title: "Some Tests Failed",
            description: `${results.summary.passed}/${results.summary.total} test cases passed`,
            variant: "destructive"
          });
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      });
    } finally {
      setIsRunning(false);
    }
  };
  
  const handleSubmit = () => {
    if (!testResults || testResults.summary.passed !== testResults.summary.total) {
      toast({
        title: "Cannot Submit",
        description: "Please pass all test cases before submitting",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Submission Successful! 🎉",
      description: "Your solution has been accepted",
    });
  };
  
  return (
    <div className="min-h-screen bg-[#0a0e27] flex flex-col">
      <Helmet>
        <title>{problem.title} - CodeSolver</title>
        <meta name="description" content={problem.description} />
      </Helmet>
      
      <Header />
      
      {/* Problem Header */}
      <div className="border-b border-gray-800 bg-gray-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="text-gray-400 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back
              </Button>
              <h1 className="text-xl font-bold text-white">
                {problem.id}. {problem.title}
              </h1>
              <span className={`text-sm font-medium ${getDifficultyColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                onClick={handleRunCode}
                disabled={isRunning}
                variant="outline"
                className="border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white"
              >
                <Play className="h-4 w-4 mr-2" />
                {isRunning ? 'Running...' : 'Run Code'}
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isRunning}
                className="bg-emerald-500 hover:bg-emerald-600"
              >
                <Send className="h-4 w-4 mr-2" />
                Submit
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full grid grid-cols-1 lg:grid-cols-2">
          {/* Left Panel - Problem Description */}
          <div className="border-r border-gray-800 bg-[#0a0e27] overflow-y-auto">
            <div className="p-6 space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-white mb-4">Description</h2>
                <p className="text-gray-300 leading-relaxed">{problem.description}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Examples</h3>
                {problem.examples.map((example, index) => (
                  <div key={index} className="mb-4 bg-gray-900 rounded-lg p-4 border border-gray-800">
                    <p className="text-sm font-medium text-gray-400 mb-2">Example {index + 1}:</p>
                    <div className="space-y-2">
                      <div>
                        <span className="text-sm font-medium text-white">Input: </span>
                        <span className="text-sm text-emerald-400">{example.input}</span>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-white">Output: </span>
                        <span className="text-sm text-emerald-400">{example.output}</span>
                      </div>
                      {example.explanation && (
                        <div>
                          <span className="text-sm font-medium text-white">Explanation: </span>
                          <span className="text-sm text-gray-300">{example.explanation}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Constraints</h3>
                <ul className="space-y-1">
                  {problem.constraints.map((constraint, index) => (
                    <li key={index} className="text-sm text-gray-300 flex items-start">
                      <span className="text-emerald-500 mr-2">•</span>
                      {constraint}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          {/* Right Panel - Code Editor and Results */}
          <div className="flex flex-col bg-[#1e1e1e]">
            <div className="flex-1 min-h-0">
              <CodeEditor
                code={code}
                onChange={setCode}
                language={language}
                onLanguageChange={setLanguage}
                problem={problem}
              />
            </div>
            
            {/* Results Panel */}
            {testResults && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: '40%' }}
                className="border-t border-gray-800 bg-[#0a0e27]"
              >
                <ResultsPanel
                  results={testResults.results}
                  summary={testResults.summary}
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeEditorPage;