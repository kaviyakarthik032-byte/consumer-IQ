import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUp, Sparkles, Bot, User } from 'lucide-react';
import { ProductInput } from '../../types';

interface AIChatPageProps {
  product: ProductInput;
  onFinishChat: (chatAnswers: Record<string, string>) => void;
  onBack: () => void;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  chips?: string[];
}

export const AIChatPage: React.FC<AIChatPageProps> = ({
  product,
  onFinishChat,
  onBack
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationStep, setConversationStep] = useState(0);
  const [collectedAnswers, setCollectedAnswers] = useState<Record<string, string>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const productName = product.product_name || 'your idea';
  const targetAudience = product.target_audience || 'target users';

  // Dynamic conversational sequence
  const conversationPrompts = [
    {
      aiText: `Great. I understand you're building ${productName}.\n\nBefore I evaluate it, I want to understand your target customer and their daily habits. Which group represents your core early adopters?`,
      chips: [
        'Urban households & apartments',
        'Students & young professionals',
        'Eco-conscious consumers',
        'Enterprise & businesses'
      ]
    },
    {
      aiText: `Got it. How do you plan to reach and acquire these early users when you launch?`,
      chips: [
        'Organic social & short-form video',
        'Direct community & word-of-mouth',
        'Targeted search & digital ads',
        'Retail & channel partnerships'
      ]
    },
    {
      aiText: `Understood. What do you see as your biggest advantage over existing alternatives in the market?`,
      chips: [
        'More affordable pricing',
        'Proprietary smart automation',
        'Superior design & convenience',
        'Faster turnaround time'
      ]
    },
    {
      aiText: `Excellent. I have structured your product data and assumptions. We are ready to begin the 7-pillar market analysis.`,
      chips: []
    }
  ];

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Initialize initial AI message on mount
  useEffect(() => {
    if (messages.length === 0) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setMessages([
          {
            id: 'msg-0',
            sender: 'ai',
            text: conversationPrompts[0].aiText,
            chips: conversationPrompts[0].chips
          }
        ]);
        setIsTyping(false);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSendResponse = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // Add user message
    const userMsgId = `user-${Date.now()}`;
    const nextStep = conversationStep + 1;

    setMessages((prev) => [
      ...prev,
      {
        id: userMsgId,
        sender: 'user',
        text: trimmed
      }
    ]);

    setInputVal('');
    setCollectedAnswers((prev) => ({
      ...prev,
      [`step_${conversationStep}`]: trimmed
    }));
    setConversationStep(nextStep);

    // AI response
    if (nextStep < conversationPrompts.length) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: conversationPrompts[nextStep].aiText,
            chips: conversationPrompts[nextStep].chips
          }
        ]);
        setIsTyping(false);
      }, 700);
    }
  };

  const handleChipClick = (chipText: string) => {
    handleSendResponse(chipText);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendResponse(inputVal);
    }
  };

  const isReadyToAnalyze = conversationStep >= 3;

  return (
    <div
      id="ai-chat-workspace"
      className="relative min-h-[calc(100vh-80px)] w-full flex flex-col justify-between max-w-4xl mx-auto px-4 sm:px-6 py-4"
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/70 shrink-0">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black tracking-tight text-slate-900">
            Consumer<span className="text-indigo-600">IQ</span>
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
            Step 2 of 3
          </span>
        </div>
      </div>

      {/* Main Conversation Area (occupies ~70% screen) */}
      <div className="flex-1 overflow-y-auto py-6 space-y-6 min-h-[50vh] max-h-[62vh] pr-1 scrollbar-thin scrollbar-thumb-slate-200">
        {messages.map((msg, index) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div className="flex items-start gap-3 max-w-[85%] sm:max-w-[75%]">
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`rounded-2xl px-5 py-4 text-sm sm:text-base leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white font-medium shadow-sm rounded-tr-xs'
                    : 'bg-white text-slate-800 font-medium border border-slate-200/80 shadow-xs rounded-tl-xs whitespace-pre-line'
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>

            {/* Suggested Chips below latest AI message */}
            {msg.sender === 'ai' &&
              msg.chips &&
              msg.chips.length > 0 &&
              index === messages.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  className="flex flex-wrap gap-2 mt-3 ml-11"
                >
                  {msg.chips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleChipClick(chip)}
                      className="text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 text-indigo-900 hover:text-indigo-600 border border-indigo-100 hover:border-indigo-300 shadow-2xs transition-all duration-150 cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </motion.div>
              )}
          </motion.div>
        ))}

        {/* AI Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-slate-200/80 rounded-2xl rounded-tl-xs px-4 py-3 shadow-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" />
              <span
                className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"
                style={{ animationDelay: '0.15s' }}
              />
              <span
                className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"
                style={{ animationDelay: '0.3s' }}
              />
            </div>
          </motion.div>
        )}

        {/* Ready to Analyze Action Card */}
        {isReadyToAnalyze && !isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 p-6 rounded-2xl bg-linear-to-r from-indigo-50 via-purple-50 to-pink-50 border border-indigo-200/80 text-center space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-indigo-700 text-xs font-bold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ready for Analysis Journey</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              All assumptions structured. Let&apos;s evaluate {productName}.
            </h3>
            <div>
              <button
                id="btn-start-analysis-journey"
                onClick={() => onFinishChat(collectedAnswers)}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-base shadow-lg shadow-indigo-600/25 transition-all active:scale-98 cursor-pointer"
              >
                <span>Begin Analysis Journey</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Large Fixed Input Composer at Bottom */}
      <div className="pt-3 border-t border-slate-200/70 shrink-0">
        <div className="relative flex items-center bg-white rounded-2xl border-2 border-slate-200 focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-500/10 shadow-sm transition-all">
          <input
            id="chat-composer-input"
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tell ConsumerIQ more about your idea..."
            className="w-full pl-5 pr-14 py-4 text-sm sm:text-base font-medium text-slate-900 bg-transparent outline-none"
          />

          <button
            id="chat-composer-send-btn"
            type="button"
            onClick={() => handleSendResponse(inputVal)}
            disabled={!inputVal.trim()}
            className="absolute right-2.5 w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-30 disabled:pointer-events-none text-white flex items-center justify-center shadow-xs transition-all cursor-pointer"
          >
            <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};
