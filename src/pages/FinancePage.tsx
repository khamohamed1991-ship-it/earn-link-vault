import React from 'react';
import { useLinks } from '../hooks/useLinks';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { DollarSign, User, Wallet } from 'lucide-react';

const FinancePage: React.FC = () => {
  const { links } = useLinks();

  const totalEarnings = links.reduce((acc, link) => acc + link.clicks * 0.001, 0);

  const binanceInfo = {
    id: '1210098577',
    name: 'User-db212',
  };

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6">المالية</h1>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الأرباح</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalEarnings.toFixed(4)}</div>
            <p className="text-xs text-muted-foreground">
              يتم تحديثها بناءً على نقرات الرابط
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">حساب السحب (Binance)</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="font-mono text-sm">{binanceInfo.name}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">ID:</span>
                    <span className="font-mono text-sm">{binanceInfo.id}</span>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>

       <Card className="mt-8">
          <CardHeader>
            <CardTitle>كيف تعمل الأرباح؟</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground space-y-2">
            <p>
              هذه مجرد واجهة توضيحية. في تطبيق حقيقي، سيتم دمج إعلانات من شبكات مثل Google AdSense.
            </p>
            <p>
              عندما يزور شخص ما رابطًا مختصرًا، يشاهد إعلانًا، وتحصل أنت على جزء من أرباح الإعلان.
              يتم تتبع الأرباح هنا بشكل تقريبي (0.001 دولار لكل نقرة) لأغراض العرض فقط.
            </p>
          </CardContent>
        </Card>
    </div>
  );
};

export default FinancePage;
