import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BookOpen, UploadCloud } from 'lucide-react';
import Link from 'next/link';
import { ProgressTracker } from '@/components/progress-tracker';

export default function Home() {
  const welcomeImage = PlaceHolderImages.find(
    (p) => p.id === 'welcome-illustration'
  );
  const userProgress = 30; // Example progress

  return (
    <div className="flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl">
        <section className="py-12 text-center md:py-24">
          <h1 className="font-headline text-4xl font-bold tracking-tighter md:text-6xl mb-4">
            Unlock the World of Stories
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-foreground/80 mb-8">
            StoryQuest Metabook transforms your favorite tales into interactive
            visual adventures. Upload a story and begin your quest!
          </p>
          <div className="relative inline-block">
            <Button
              asChild
              size="lg"
              className="px-10 py-6 text-lg rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
            >
              <Link href="/library">
                Start Your Quest
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="grid items-center gap-8 md:grid-cols-2">
          <div className="flex justify-center">
            {welcomeImage && (
              <Image
                src={welcomeImage.imageUrl}
                alt={welcomeImage.description}
                width={600}
                height={450}
                className="rounded-2xl shadow-xl"
                data-ai-hint={welcomeImage.imageHint}
                priority
              />
            )}
          </div>
          <div className="flex justify-center">
            <ProgressTracker progress={userProgress} />
          </div>
        </section>

        <section className="py-12 md:py-24">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">
              How It Works
            </h2>
          </div>
          <div className="grid gap-8 text-center md:grid-cols-3">
            <div className="flex flex-col items-center">
              <div className="mb-4 rounded-full bg-white p-4 shadow-md">
                <UploadCloud className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">1. Upload a Story</h3>
              <p className="text-foreground/80">
                Easily upload any story in PDF format and let the magic begin.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-4 rounded-full bg-white p-4 shadow-md">
                <BookOpen className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">2. Explore Visually</h3>
              <p className="text-foreground/80">
                See your story&apos;s chapters, characters, and settings come to
                life.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-4 rounded-full bg-white p-4 shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <path d="m12 3-1.9 5.8a2 2 0 0 1-1.2 1.2L3 12l5.8 1.9a2 2 0 0 1 1.2 1.2L12 21l1.9-5.8a2 2 0 0 1 1.2-1.2L21 12l-5.8-1.9a2 2 0 0 1-1.2-1.2Z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold">3. Create with AI</h3>
              <p className="text-foreground/80">
                Generate stunning visual prompts from any part of your story.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
