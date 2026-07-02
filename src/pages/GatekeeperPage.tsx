import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';

const GatekeeperPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const { login, attempts, isBlocked } = useAuth();
  const navigate = useNavigate();

  if (isBlocked) {
    return (
      <div dir="rtl" className="flex items-center justify-center min-h-screen bg-background">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-2xl text-destructive">تم حظر جهازك</CardTitle>
          </CardHeader>
          <CardContent>
            <p>لقد تجاوزت الحد الأقصى لمحاولات تسجيل الدخول.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      toast.success('تم تسجيل الدخول بنجاح!');
      navigate('/dashboard');
    } else {
      const newAttempts = attempts + 1;
      const remaining = 5 - newAttempts;
      if (remaining > 0) {
        toast.error(`كلمة مرور غير صحيحة. تبقى لديك ${remaining} محاولات.`);
      } else {
        toast.error('فشلت جميع المحاولات. تم حظر هذا الجهاز.');
      }
    }
  };

  return (
    <div dir="rtl" className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">مرحباً بك</CardTitle>
          <CardDescription>الرجاء إدخال كلمة المرور للمتابعة</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="password">كلمة المرور</label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">دخول</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default GatekeeperPage;
