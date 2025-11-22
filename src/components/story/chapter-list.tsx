import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface Chapter {
  id: number;
  title: string;
}

export function ChapterList({ chapters }: { chapters: Chapter[] }) {
  const chapterIcons = [
    PlaceHolderImages.find((p) => p.id === 'chapter-icon-1'),
    PlaceHolderImages.find((p) => p.id === 'chapter-icon-2'),
    PlaceHolderImages.find((p) => p.id === 'chapter-icon-3'),
  ].filter((p): p is NonNullable<typeof p> => p !== undefined);

  return (
    <Card className="rounded-2xl">
      <CardContent className="p-6">
        <ul className="space-y-4">
          {chapters.map((chapter, index) => {
            const icon = chapterIcons[index % chapterIcons.length];
            return (
              <li
                key={chapter.id}
                className="flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-accent"
              >
                {icon && (
                  <div className="rounded-lg bg-muted p-2">
                    <Image
                      src={icon.imageUrl}
                      alt={icon.description}
                      width={40}
                      height={40}
                      className="rounded-md"
                      data-ai-hint={icon.imageHint}
                    />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-lg">Chapter {chapter.id}</p>
                  <p className="text-muted-foreground">{chapter.title}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
