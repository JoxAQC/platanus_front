import { ProgressTracker } from '@/components/progress-tracker';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const stories = [
  {
    id: 'alice-in-wonderland',
    title: 'Alice in Wonderland',
    description:
      'A young girl named Alice falls through a rabbit hole into a fantasy world populated by peculiar, anthropomorphic creatures.',
    coverSeed: 'alice',
  },
  {
    id: 'the-hobbit',
    title: 'The Hobbit',
    description:
      'The quest of home-loving Bilbo Baggins to win a share of the treasure guarded by Smaug the dragon.',
    coverSeed: 'hobbit',
  },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto max-w-7xl p-4 md:p-8">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h1 className="font-headline mb-8 text-4xl font-bold tracking-tighter md:text-5xl">
            Story Library
          </h1>
          <div className="grid gap-6 md:grid-cols-2">
            {stories.map((story) => (
              <Link
                href={`/story/${story.id}`}
                key={story.id}
                className="group"
              >
                <Card className="h-full overflow-hidden rounded-2xl shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
                  <Image
                    src={`https://picsum.photos/seed/${story.coverSeed}/400/250`}
                    width={400}
                    height={250}
                    alt={`Cover for ${story.title}`}
                    className="w-full object-cover"
                    data-ai-hint="book cover"
                  />
                  <CardHeader>
                    <CardTitle>{story.title}</CardTitle>
                    <CardDescription className="h-10 line-clamp-2">
                      {story.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm font-semibold text-primary">
                      Explore Story{' '}
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <ProgressTracker progress={25} />
          </div>
        </div>
      </div>
    </div>
  );
}