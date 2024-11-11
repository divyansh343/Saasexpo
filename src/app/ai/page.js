'use client'
import React, { useEffect, useState } from 'react'

const Page = () => {
  const [essay, setEssay] = useState(null);

  useEffect(() => {
    const fetchEssay = async () => {
      const customPrompt = 'Write a 500-word essay on the history of artificial intelligence.';
      const customParams = {
        topic: 'artificial intelligence',
        wordCount: '500',
        audience: 'general public',
      };

      const customParamsString = new URLSearchParams(customParams).toString();
      const response = await fetch(`https://ai.divyanshpal300.workers.dev/?customPrompt=${encodeURIComponent(customPrompt)}&${customParamsString}`);
      const data = await response.text();
      console.log(data);
      setEssay(data);
    };

    fetchEssay();
  }, []);

  return (
    <div>{essay ? essay : 'Loading...'}</div>
  )
}

export default Page