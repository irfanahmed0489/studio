import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { MainNav } from '@/components/layout/main-nav';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { ProtectedRoute } from '@/components/auth/protected-route';

export const metadata: Metadata = {
  title: 'G-One Health Hub',
  description: 'Your all-in-one health management assistant.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <ProtectedRoute>
            <SidebarProvider>
              <div className="flex min-h-screen w-full bg-background">
                <Sidebar>
                  <MainNav />
                </Sidebar>
                <SidebarInset className="p-0">
                  {children}
                </SidebarInset>
              </div>
            </SidebarProvider>
          </ProtectedRoute>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
