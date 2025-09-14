import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  showBackButton?: boolean;
  actions?: React.ReactNode;
  useContainer?: boolean;
}

export const MainLayout = ({ children, title, showBackButton = true, actions, useContainer = true }: MainLayoutProps) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="flex-shrink-0 sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            {showBackButton && (
              <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Voltar</span>
              </Button>
            )}
            <h1 className="text-xl font-bold text-gray-800">{title}</h1>
          </div>
          <div>{actions}</div>
        </div>
      </header>
      <main className={`flex-1 ${useContainer ? 'overflow-y-auto' : 'overflow-hidden'}`}>
        {useContainer ? (
          <div className="container py-4 sm:py-6 lg:py-8">{children}</div>
        ) : (
          children
        )}
      </main>
    </div>
  );
};