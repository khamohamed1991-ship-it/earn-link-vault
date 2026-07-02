import React, { useState } from 'react';
import { useLinks } from '../hooks/useLinks';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Copy, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const DashboardPage: React.FC = () => {
  const [longUrl, setLongUrl] = useState('');
  const { links, addLink, deleteLink } = useLinks();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
        new URL(longUrl);
    } catch (_) {
        toast.error('الرجاء إدخال رابط صالح.');
        return;
    }
    addLink(longUrl);
    setLongUrl('');
    toast.success('تم إنشاء الرابط المختصر بنجاح!');
  };

  const getShortUrl = (id: string) => `${window.location.origin}/s/${id}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
        toast.info('تم نسخ الرابط!');
    }).catch(()=> {
        toast.error('فشل نسخ الرابط.');
    });
  };

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6">لوحة التحكم</h1>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>إنشاء رابط جديد</CardTitle>
          <CardDescription>الصق الرابط الطويل هنا لإنشاء نسخة مختصرة.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
            <Input
              type="url"
              placeholder="https://example.com/very/long/url/to/shorten"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              required
              className="flex-grow text-left"
              dir="ltr"
            />
            <Button type="submit">اختصر الرابط</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>الروابط الخاصة بك</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden md:table-cell">الرابط الأصلي</TableHead>
                  <TableHead>الرابط المختصر</TableHead>
                  <TableHead className="text-center">النقرات</TableHead>
                  <TableHead className="text-right">إجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {links.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">
                      لم تقم بإنشاء أي روابط بعد.
                    </TableCell>
                  </TableRow>
                ) : (
                  links.map((link) => (
                    <TableRow key={link.id}>
                      <TableCell className="hidden md:table-cell max-w-xs truncate">
                        <a href={link.originalUrl} target="_blank" rel="noopener noreferrer" className="hover:underline text-muted-foreground text-sm">
                          {link.originalUrl}
                        </a>
                      </TableCell>
                      <TableCell>
                        <a href={getShortUrl(link.id)} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
                          {getShortUrl(link.id)}
                        </a>
                      </TableCell>
                      <TableCell className="text-center font-mono">{link.clicks}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                           <Button variant="ghost" size="icon" onClick={() => handleCopy(getShortUrl(link.id))}>
                             <Copy className="h-4 w-4" />
                           </Button>
                           <Button variant="ghost" size="icon" onClick={() => deleteLink(link.id)} className="text-destructive hover:text-destructive/90">
                             <Trash2 className="h-4 w-4" />
                           </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
