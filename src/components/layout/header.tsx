import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export function Header() {
  const mascot = PlaceHolderImages.find((p) => p.id === 'condor-quipu-mascot');

  const navLinks = (
    <>
      <Button
        variant="ghost"
        className="text-white hover:bg-white/10 hover:text-white"
        asChild
      >
        <Link href="/library">Library</Link>
      </Button>
      <Avatar>
        <AvatarImage
          src="https://picsum.photos/seed/profile/100/100"
          alt="User profile"
          data-ai-hint="profile avatar"
        />
        <AvatarFallback>U</AvatarFallback>
      </Avatar>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-[#5F9EA0] backdrop-blur supports-[backdrop-filter]:bg-[#5F9EA0]/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {mascot && (
            <Image
              src={mascot.imageUrl}
              alt={mascot.description}
              width={40}
              height={40}
              className="rounded-full"
              data-ai-hint={mascot.imageHint}
            />
          )}
          <span className="font-headline text-xl font-bold text-white">
            StoryQuest
          </span>
        </Link>

        <nav className="hidden items-center gap-4 md:flex">{navLinks}</nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10 hover:text-white"
              >
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-l-0 bg-[#5F9EA0] text-white"
            >
              <nav className="flex flex-col items-center gap-6 pt-10">
                <Link href="/" className="mb-4 flex items-center gap-2">
                  {mascot && (
                    <Image
                      src={mascot.imageUrl}
                      alt={mascot.description}
                      width={40}
                      height={40}
                      className="rounded-full"
                      data-ai-hint={mascot.imageHint}
                    />
                  )}
                  <span className="font-headline text-xl font-bold text-white">
                    StoryQuest
                  </span>
                </Link>
                {navLinks}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
