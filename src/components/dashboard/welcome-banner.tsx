import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function WelcomeBanner() {
  const bannerImage = PlaceHolderImages.find(img => img.id === 'welcome-banner');

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="relative h-48 w-full md:h-60">
          {bannerImage && (
            <Image
              src={bannerImage.imageUrl}
              alt={bannerImage.description}
              fill
              className="object-cover"
              data-ai-hint={bannerImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
          <div className="absolute inset-0 flex flex-col justify-center p-6 md:p-8 lg:p-10">
            <h2 className="font-headline text-2xl font-bold text-white md:text-3xl lg:text-4xl">
              Welcome back, User!
            </h2>
            <p className="mt-2 max-w-lg text-sm text-gray-200 md:text-base">
              Your health is your greatest wealth. Let's see how you're doing today.
            </p>
            <div className="mt-4">
              <Button asChild className="bg-white/90 text-black hover:bg-white">
                <a href="/health-tracker">
                  View Health Trends
                  <ArrowRight />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
