import { useState, useRef, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import AIMessageBubble from './AIMessageBubble';
import AITypingIndicator from './AITypingIndicator';
import AIQuickActions from './AIQuickActions';
import AIInputBar from './AIInputBar';

const DUMMY_RESPONSES = {
  summarize:
    "This lecture covers RAG (Retrieval-Augmented Generation) pipelines. Key points: (1) Retrieval fetches relevant context from a knowledge base, (2) that context is injected into the prompt, (3) the model generates a grounded response. This reduces hallucinations compared to relying on the model's parametric memory alone.",
  explain:
    "Think of it like an open-book exam. Instead of relying purely on memory (what the model learned during training), RAG lets the model 'look up' relevant information from a document store before answering — similar to how you'd flip to the right page in a textbook before writing your answer.",
  flashcards:
    "Here are 3 flashcards from this lesson:\n\n1. Q: What does RAG stand for?\nA: Retrieval-Augmented Generation\n\n2. Q: Why use RAG over fine-tuning?\nA: It's cheaper, faster to update, and reduces hallucination risk.\n\n3. Q: What's a vector database used for in RAG?\nA: Storing embeddings for fast semantic similarity search.",
  quiz:
    "Quick quiz generated! Question 1: What is the primary benefit of RAG over relying solely on model memory? (A) Faster inference (B) Reduced hallucinations (C) Smaller model size (D) Lower cost — the correct answer is B.",
  default:
    "That's a great question about this lesson! Based on the current material, the key idea is understanding how retrieval and generation work together. Would you like me to break this down further, or generate a quiz to test your understanding?",
};

const getResponseFor = (actionId, userText) => {
  if (actionId && DUMMY_RESPONSES[actionId]) return DUMMY_RESPONSES[actionId];
  return DUMMY_RESPONSES.default;
};

const AIChatPanel = ({ lessonTitle }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: `Hi! I'm your AI Tutor for "${lessonTitle}". Ask me anything, or use a quick action below to get started.`,
    },
  ]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, typing]);

  const pushAssistantReply = (actionId) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: getResponseFor(actionId),
        },
      ]);
    }, 1100);
  };

  const handleSend = (text) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: 'user', content: text },
    ]);
    pushAssistantReply(null);
  };

  const handleQuickAction = (actionId, label) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: 'user', content: label },
    ]);
    pushAssistantReply(actionId);
  };

  return (
    <div className="flex flex-col h-[520px] glass-card p-4">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">AI Tutor</h3>
          <p className="text-[11px] text-slate-500">Always here to help</p>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4"
      >
        {messages.map((m) => (
          <AIMessageBubble key={m.id} role={m.role} content={m.content} />
        ))}
        {typing && <AITypingIndicator />}
      </div>

      <div className="space-y-3">
        <AIQuickActions onAction={handleQuickAction} />
        <AIInputBar onSend={handleSend} disabled={typing} />
      </div>
    </div>
  );
};

export default AIChatPanel;