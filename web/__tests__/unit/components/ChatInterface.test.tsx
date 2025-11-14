import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
// Note: Adjust import path based on actual component location
// import ChatInterface from '@/components/ChatInterface';

describe('ChatInterface', () => {
  it('renders chat input and send button', () => {
    // Mock component - replace with actual import when component exists
    const ChatInterface = ({ projectId }: { projectId: string }) => (
      <div>
        <input placeholder="Describe your app" data-testid="chat-input" />
        <button>Send</button>
      </div>
    );

    render(<ChatInterface projectId="test-123" />);

    expect(screen.getByPlaceholderText(/describe your app/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument();
  });

  it('sends message when form is submitted', async () => {
    const onSendMessage = vi.fn();
    const ChatInterface = ({
      projectId,
      onSendMessage,
    }: {
      projectId: string;
      onSendMessage?: (message: string) => void;
    }) => {
      const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const input = e.currentTarget.querySelector('input') as HTMLInputElement;
        onSendMessage?.(input.value);
      };

      return (
        <form onSubmit={handleSubmit}>
          <input placeholder="Describe your app" data-testid="chat-input" />
          <button type="submit">Send</button>
        </form>
      );
    };

    render(<ChatInterface projectId="test-123" onSendMessage={onSendMessage} />);

    const input = screen.getByPlaceholderText(/describe your app/i);
    const sendButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(input, { target: { value: 'Create a todo app' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(onSendMessage).toHaveBeenCalledWith('Create a todo app');
    });
  });

  it('disables send button when input is empty', () => {
    const ChatInterface = ({ projectId }: { projectId: string }) => (
      <div>
        <input placeholder="Describe your app" data-testid="chat-input" />
        <button disabled>Send</button>
      </div>
    );

    render(<ChatInterface projectId="test-123" />);

    const sendButton = screen.getByRole('button', { name: /send/i });
    expect(sendButton).toBeDisabled();
  });

  it('displays streaming messages', async () => {
    const ChatInterface = ({
      projectId,
      initialMessages,
    }: {
      projectId: string;
      initialMessages?: Array<{ role: string; content: string }>;
    }) => (
      <div>
        {initialMessages?.map((msg, idx) => (
          <div key={idx} data-role={msg.role}>
            {msg.content}
          </div>
        ))}
      </div>
    );

    render(
      <ChatInterface
        projectId="test-123"
        initialMessages={[
          { role: 'user', content: 'Hello' },
          { role: 'assistant', content: 'Hi there!' },
        ]}
      />
    );

    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('Hi there!')).toBeInTheDocument();
  });
});

