import React from 'react';
import { AssistantResult } from '../types';
import { DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface AssistantResultDisplayProps {
  result: AssistantResult | null;
  language: 'ka' | 'en';
}

export const AssistantResultDisplay: React.FC<AssistantResultDisplayProps> = ({ result, language }) => {
  if (!result) return null;

  const text = (key: string, ka: string, en: string) => (language === 'ka' ? ka : en);

  return (
    <>
      <DialogHeader>
        <DialogTitle>{result.output.title}</DialogTitle>
        <DialogDescription>
          {text('result-generated-at', 'შედეგი დაგენერირდა:', 'Result generated at:')}{' '}
          {new Date(result.timestamp).toLocaleString()}
        </DialogDescription>
      </DialogHeader>
      <div className="flex-grow overflow-y-auto mt-4 pr-4 -mr-4 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>{text('full-response', 'სრული პასუხი', 'Full Response')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground whitespace-pre-wrap">{result.output.content}</p>
          </CardContent>
        </Card>
        {result.output.sources && result.output.sources.length > 0 && (
            <Card>
                <CardHeader><CardTitle>{text('sources', 'წყაროები', 'Sources')}</CardTitle></CardHeader>
                <CardContent>
                    <ul className="list-disc pl-5 space-y-2">
                        {result.output.sources.map((source, index) => (
                            <li key={index} className="text-sm">
                                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" title={source.uri}>
                                    {source.title || source.uri}
                                </a>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        )}
      </div>
    </>
  );
};
