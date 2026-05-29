"use client";

import { useState } from "react";
import { MessageSquare, Copy, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ResponseCard({ response }: { response: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <MessageSquare className="h-4 w-4" />
          Draft Response
        </CardTitle>
        <CardAction>
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span className="ml-1">{copied ? "Copied!" : "Copy"}</span>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="rounded-md bg-muted/50 p-4">
          <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground">
            {response}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
}
