// Chat Interface Component
// Purpose: AI chat interface for project requirements gathering
// Effect: Allows users to chat with AI to refine their app requirements
// Decision: Use Vercel AI SDK useChat hook for streaming responses

'use client';

import { useState, useEffect } from 'react';
import { useChat } from 'ai/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/loading';
import { useAuth } from '@/contexts/auth-context';

interface ChatInterfaceProps {
  projectId: string;
}

export function ChatInterface({ projectId }: ChatInterfaceProps) {
  const { user } = useAuth();
  const [authToken, setAuthToken] = useState<string | null>(null);

  // Get auth token
  useEffect(() => {
    if (user) {
      user.getIdToken().then((token) => {
        setAuthToken(token);
      });
    }
  }, [user]);
  
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    body: { projectId, userId: user?.uid },
    headers: authToken ? {
      authorization: `Bearer ${authToken}`,
    } : {},
  });

  return (
    <div className="flex flex-col h-full border rounded-lg overflow-hidden">
      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.length === 0 && (
            <Card className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">Welcome to Flutty AI</h3>
              <p className="text-muted-foreground text-sm">
                Describe your Flutter app idea and I'll help you build it. Start by telling me what kind of app you want to create.
              </p>
            </Card>
          )}
          
          {messages.map((message) => {
            const isUser = message.role === 'user';
            
            return (
              <div
                key={message.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    isUser
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            );
          })}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg px-4 py-2 flex items-center gap-2">
                <LoadingSpinner size="sm" />
                <span className="text-sm text-muted-foreground">AI is thinking...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Form */}
      <div className="border-t p-4 bg-background">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder="Describe your app idea or ask questions..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading || !input.trim()}>
            {isLoading ? (
              <>
                <LoadingSpinner size="sm" />
                <span className="ml-2">Sending</span>
              </>
            ) : (
              'Send'
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}

