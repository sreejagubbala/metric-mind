"use client";

import { useState } from "react";

import ChatHeader from "../../components/ChatHeader";
import ChatBox from "../../components/ChatBox";
import ChatInput from "../../components/ChatInput";
import ChatHistory from "../../components/ChatHistory";

type Message = {
  sender: "AI" | "You";
  text: string;
};

type AIResponse = {
  question?: string;
  answer?: string;
  tool_used?: string;
  visualization?: string;
  data?: unknown;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "AI",
      text: "Hello! Ask me any business question.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  async function sendQuestion(question: string) {
    setMessages((previousMessages) => [
      ...previousMessages,
      {
        sender: "You",
        text: question,
      },
    ]);

    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8001/ask",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: question,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          `AI Agent returned status ${response.status}`
        );
      }

      const data: AIResponse =
        await response.json();

      const answer =
        data.answer ||
        "The AI Agent returned no answer.";

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          sender: "AI",
          text: answer,
        },
      ]);
    } catch (error) {
      console.error(
        "AI Agent connection error:",
        error
      );

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          sender: "AI",
          text:
            "Unable to connect to the AI Agent. " +
            "Please make sure it is running on port 8001.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: "#f8fafc",
      }}
    >
      {/* Chat History */}
      <ChatHistory />

      {/* Main Chat Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <ChatHeader />

        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px",
          }}
        >
          <ChatBox messages={messages} />
        </div>

        {/* Input */}
        <ChatInput
          onSend={sendQuestion}
          loading={loading}
        />
      </div>
    </div>
  );
}
