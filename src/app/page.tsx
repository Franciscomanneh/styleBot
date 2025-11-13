import ChatPanel from '@/components/chat-panel';

export default function Home() {
  return (
    <div className="flex h-svh flex-col">
      <main className="flex flex-1 flex-col items-center justify-center bg-background p-4">
        <div className="w-full max-w-2xl flex-1 flex flex-col">
          <header className="text-center my-8">
            <h1 className="text-4xl font-headline font-bold text-primary-foreground">StyleBot 👗</h1>
            <p className="text-muted-foreground mt-2">Your AI-powered Fashion Stylist</p>
          </header>
          <ChatPanel />
        </div>
      </main>
      <footer className="text-center p-4 bg-background">
        <p className="text-sm text-muted-foreground">
          This is a demo Fashion Stylist Bot created by Francisco Manneh.
        </p>
      </footer>
    </div>
  );
}
