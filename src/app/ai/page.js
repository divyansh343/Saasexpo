'use client'
import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shadcn/ui/card';
import { Button } from '@/shadcn/ui/button';
import { Textarea } from '@/shadcn/ui/textarea';
import { Input } from '@/shadcn/ui/input';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const TextGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [params, setParams] = useState([{ key: '', value: '' }]);
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAddParam = () => {
    setParams([...params, { key: '', value: '' }]);
  };

  const handleRemoveParam = (index) => {
    setParams(params.filter((_, i) => i !== index));
  };

  const handleParamChange = (index, field, value) => {
    const newParams = [...params];
    newParams[index][field] = value;
    setParams(newParams);
  };

  const handleSubmit = async () => {
    try {
      setIsLoading(true);

      // Convert params array to object
      const paramsObject = params.reduce((acc, { key, value }) => {
        if (key && value) {
          acc[key] = value;
        }
        return acc;
      }, {});

      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          params: paramsObject,
        }),
      });

      const data = await response.json();
      setResult(data.result.response); // Convert object to string
    } catch (error) {
      console.error('Failed to generate text:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>AI Superpower</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Prompt</label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter your prompt here..."
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Parameters</label>
            {params.map((param, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  placeholder="Key"
                  value={param.key}
                  onChange={(e) => handleParamChange(index, 'key', e.target.value)}
                  className="flex-1"
                />
                <Input
                  placeholder="Value"
                  value={param.value}
                  onChange={(e) => handleParamChange(index, 'value', e.target.value)}
                  className="flex-1"
                />
                <Button
                  variant="destructive"
                  onClick={() => handleRemoveParam(index)}
                  className="px-3"
                >
                  ×
                </Button>
              </div>
            ))}
            <Button onClick={handleAddParam} variant="outline" className="w-full">
              Add Parameter
            </Button>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={isLoading || !prompt.trim()}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Text'
            )}
          </Button>

          {result && (
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">Result</label>
              <div className="p-4 bg-gray-50 rounded-lg whitespace-pre-wrap">
                <p className='prose prose-md max-w-none text-md text-gray-800 prose-headings:text-[#2563eb] prose-a:text-[#2563eb] prose-strong:text-[#2563eb]'>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{result}</ReactMarkdown>
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TextGenerator;