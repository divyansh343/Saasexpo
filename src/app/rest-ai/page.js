'use client'
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function RestAIPage() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/rest-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (data.result) {
        setResult(data.result);
      } else {
        setResult('Error: Unable to get response');
      }
    } catch (error) {
      setResult('Error: API request failed');
    }
  };

  return (
    <div className="p-6 mx-auto bg-white rounded-xl shadow-md flex flex-col items-center space-x-4">
      <div>
        <h1 className="text-xl font-semibold">AI Text Generation Demo</h1>
        <form onSubmit={handleSubmit} className="mt-4">
          <textarea
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            rows={4}
          />
          <button type="submit" className="mt-3 w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">Generate Text</button>
        </form>
        {result && <div className="mt-4"><h3 className="text-lg font-semibold">Response:</h3><div className="p-4 bg-gray-50 rounded-lg whitespace-pre-wrap">
                <p className='prose prose-md max-w-none text-md text-gray-800 prose-headings:text-[#2563eb] prose-a:text-[#2563eb] prose-strong:text-[#2563eb]'>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{result}</ReactMarkdown>
                </p>
              </div></div>}
      </div>
    </div>
  );
}
