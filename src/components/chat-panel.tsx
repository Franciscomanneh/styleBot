"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SendHorizontal, Bot, User, Loader2 } from "lucide-react";
import { getBotResponse } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import ChatMessage from "@/components/chat-message";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

type Message = {
  id: number;
  sender: "user" | "bot";
  text: string;
};

const formSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type FormValues = z.infer<typeof formSchema>;

const examplePrompts = [
  "What should I wear for a wedding?",
  "Give me a casual outfit idea.",
  "Suggest colors for a summer look.",
];

export default function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (sender: "user" | "bot", text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), sender, text },
    ]);
  };

  const handlePromptClick = (prompt: string) => {
    form.setValue("message", prompt);
    handleSubmit({ message: prompt });
  };

  const handleSubmit: SubmitHandler<FormValues> = async (data) => {
    const userMessage = data.message;
    addMessage("user", userMessage);
    form.reset();

    startTransition(async () => {
      addMessage("bot", "..."); // Placeholder for typing indicator
      const response = await getBotResponse(userMessage);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.text === "..." && msg.sender === "bot"
            ? { ...msg, text: response }
            : msg
        )
      );
    });
  };

  return (
    <Card className="flex flex-col flex-1 w-full shadow-lg border-border/80">
      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            <ChatMessage
              sender="bot"
              text="Hello! How can I help you style your look today?"
            />
            {messages.map((msg) => (
              <ChatMessage key={msg.id} sender={msg.sender} text={msg.text} />
            ))}
          </div>
        </ScrollArea>
        <div className="p-4 border-t bg-card">
           <div className="flex flex-wrap gap-2 mb-4 justify-center">
            {examplePrompts.map((prompt) => (
              <Button
                key={prompt}
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => handlePromptClick(prompt)}
                disabled={isPending}
              >
                {prompt}
              </Button>
            ))}
          </div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="flex items-center gap-2"
            >
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input
                        placeholder="Ask for fashion advice..."
                        {...field}
                        disabled={isPending}
                        className="text-base"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" size="icon" disabled={isPending}>
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <SendHorizontal className="h-4 w-4" />
                )}
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}
