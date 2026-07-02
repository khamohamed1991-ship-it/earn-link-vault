import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLinks } from '../hooks/useLinks';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Clock } from 'lucide-react';

const AdPlaceholder: React.FC<{ title: string, className?: string }> = ({ title, className }) => (
  <div className={`border-2 border-dashed border-muted-foreground/30 bg-muted/20 rounded-lg flex items-center justify-center text-muted-foreground/80 ${className}`}>
    <div className="text-center">
        <p className="font-bold text-lg">مساحة إعلانية</p>
        <p className="text-sm">{title}</p>
    </div>
  </div>
);

const ShortLinkPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getLink, incrementClick } = useLinks();
  const [countdown, setCountdown] = useState(5);
  
  const link = useMemo(() => id ? getLink(id) : null, [id, getLink]);

  useEffect(() => {
    if (id && link) {
      incrementClick(id);
    }
  }, [id, incrementClick, link]);

  useEffect(() => {
      if (!id) {
          navigate('/dashboard', { replace: true });
          return;
      }
      const timer = setTimeout(() => {
        const currentLink = getLink(id);
        if(!currentLink) {
            navigate('/dashboard', { replace: true });
        }
    }, 1000)
    return () => clearTimeout(timer);
  },[id, getLink, navigate]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  if (!link) {
    return (
        <div dir="rtl" className="flex items-center justify-center min-h-screen bg-background">
            <div className="text-center space-y-2">
                <p className="text-lg">جاري تحميل الرابط...</p>
                <p className="text-sm text-muted-foreground">إذا استغرق الأمر وقتاً طويلاً، فقد يكون الرابط غير صالح.</p>
            </div>
        </div>
    );
  }

  const handleContinue = () => {
    window.location.href = link.originalUrl;
  };

  return (
    <div dir="rtl" className="flex flex-col items-center justify-between min-h-screen bg-background p-4">
        <div className="absolute top-[-9999px] left-[-9999px]">
            <AdPlaceholder title="إعلان مخفي 1" />
        </div>
        <div className="absolute opacity-0 pointer-events-none">
            <AdPlaceholder title="إعلان مخفي 2" />
        </div>

        <header className="w-full max-w-5xl mx-auto">
             <AdPlaceholder title="إعلان بانر علوي" className="h-24 w-full"/>
        </header>

        <main className="flex-grow flex items-center justify-center w-full">
            <Card className="w-full max-w-md text-center shadow-2xl">
                <CardHeader>
                    <CardTitle>الرابط الخاص بك على وشك التحضير</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                    {countdown > 0 ? (
                        <div className="my-4 space-y-4">
                            <div className="flex items-center justify-center gap-3 text-2xl font-bold text-primary">
                                <Clock className="h-8 w-8" />
                                <span>{countdown}</span>
                            </div>
                            <p className="text-muted-foreground">الرجاء الانتظار...</p>
                            <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                                <div className="bg-primary h-2.5 rounded-full transition-all duration-1000 ease-linear" style={{ width: `${(5 - countdown) / 5 * 100}%` }}></div>
                            </div>
                        </div>
                    ) : (
                        <Button onClick={handleContinue} size="lg" className="w-full animate-pulse mt-4">
                            اضغط هنا للمتابعة إلى الرابط
                        </Button>
                    )}
                </CardContent>
            </Card>
        </main>
        
        <footer className="w-full max-w-5xl mx-auto">
             <AdPlaceholder title="إعلان بانر سفلي" className="h-24 w-full"/>
        </footer>
    </div>
  );
};

export default ShortLinkPage;
