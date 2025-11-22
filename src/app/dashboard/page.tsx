import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ArrowRight, UploadCloud } from 'lucide-react';
import Image from 'next/image';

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
    <div className="container mx-auto max-w-6xl p-4 md:p-8">
      <h1 className="font-headline mb-8 text-4xl font-bold tracking-tighter md:text-5xl">
        Your Story Library
      </h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => (
          <Link href={`/story/${story.id}`} key={story.id} className="group">
            <Card className="h-full overflow-hidden rounded-2xl shadow-md transition-all hover:shadow-xl hover:-translate-y-1">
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
                <CardDescription className="line-clamp-2 h-10">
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
        <Card className="flex min-h-[300px] h-full flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center">
          <UploadCloud className="mb-4 h-12 w-12 text-muted-foreground" />
          <h3 className="text-xl font-bold">Add a new story</h3>
          <p className="mt-2 text-muted-foreground">
            Click the upload button to start a new adventure.
          </p>
        </Card>
      </div>
    </div>
  );
}
