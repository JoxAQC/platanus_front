'use server';

import { ChapterList } from '@/components/story/chapter-list';
import { CharacterList } from '@/components/story/character-list';
import { StoryVisualizer } from '@/components/story/story-visualizer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Mock data, in a real app this would come from a database based on params.id
const storyData = {
  title: 'Alice in Wonderland',
  content:
    "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, 'and what is the use of a book,' thought Alice 'without pictures or conversations?' So she was considering in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy-chain would be worth the trouble of getting up and picking the daisies, when suddenly a White Rabbit with pink eyes ran close by her. There was nothing so very remarkable in that; nor did Alice think it so very much out of the way to hear the Rabbit say to itself, 'Oh dear! Oh dear! I shall be late!' (when she thought it over afterwards, it occurred to her that she ought to have wondered at this, but at the time it all seemed quite natural); but when the Rabbit actually took a watch out of its waistcoat-pocket, and looked at it, and then hurried on, Alice started to her feet, for it flashed across her mind that she had never before seen a rabbit with either a waistcoat-pocket, or a watch to take out of it, and burning with curiosity, she ran across the field after it, and fortunately was just in time to see it pop down a large rabbit-hole under the hedge.",
  chapters: [
    { id: 1, title: 'Down the Rabbit-Hole' },
    { id: 2, title: 'The Pool of Tears' },
    { id: 3, title: 'A Caucus-Race and a Long Tale' },
  ],
  characters: [
    { name: 'Alice', description: 'A curious young girl.' },
    { name: 'White Rabbit', description: 'An anxious rabbit in a waistcoat.' },
    { name: 'Queen of Hearts', description: 'A tyrant who loves beheadings.' },
  ],
  settings: ['A river bank', 'A rabbit hole', 'A magical garden'],
};

export default async function StoryPage({
  params,
}: {
  params: { id: string };
}) {
  // In a real app, you would fetch story data based on params.id
  // const story = await getStory(params.id);

  return (
    <div className="container mx-auto max-w-7xl p-4 md:p-8">
      <h1 className="font-headline mb-2 text-4xl font-bold tracking-tighter md:text-5xl">
        {storyData.title}
      </h1>
      <p className="mb-8 text-lg text-muted-foreground">
        Explore the elements of your story.
      </p>

      <Tabs defaultValue="visualizer" className="w-full">
        <TabsList className="grid w-full grid-cols-3 rounded-xl md:w-[400px]">
          <TabsTrigger value="visualizer" className="rounded-lg">
            Visualizer
          </TabsTrigger>
          <TabsTrigger value="chapters" className="rounded-lg">
            Chapters
          </TabsTrigger>
          <TabsTrigger value="characters" className="rounded-lg">
            Characters
          </TabsTrigger>
        </TabsList>
        <TabsContent value="visualizer" className="mt-6">
          <StoryVisualizer content={storyData.content} />
        </TabsContent>
        <TabsContent value="chapters" className="mt-6">
          <ChapterList chapters={storyData.chapters} />
        </TabsContent>
        <TabsContent value="characters" className="mt-6">
          <CharacterList characters={storyData.characters} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
