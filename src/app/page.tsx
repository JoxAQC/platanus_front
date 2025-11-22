import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Heart, Utensils, ToyBrick, Gamepad2 } from 'lucide-react';
import { UploadButton } from '@/components/upload-button';

const features = [
  {
    icon: <Heart className="h-8 w-8 text-white" />,
    title: 'Great Teachers',
    description:
      'Da natum timeam ius. Sed mazim essent recusabo ei, eum et senserit reformi. Eos legere aperiri facilisi in.',
    bgColor: 'bg-red-400',
  },
  {
    icon: <Utensils className="h-8 w-8 text-white" />,
    title: 'Delicious Meals',
    description:
      'Da natum timeam ius. Sed mazim essent recusabo ei, eum et senserit reformi. Eos legere aperiri facilisi in.',
    bgColor: 'bg-yellow-400',
  },
  {
    icon: <ToyBrick className="h-8 w-8 text-white" />,
    title: 'Excellent Programmes',
    description:
      'Da natum timeam ius. Sed mazim essent recusabo ei, eum et senserit reformi. Eos legere aperiri facilisi in.',
    bgColor: 'bg-green-400',
  },
  {
    icon: <Gamepad2 className="h-8 w-8 text-white" />,
    title: 'Funny Games',
    description:
      'Da natum timeam ius. Sed mazim essent recusabo ei, eum et senserit reformi. Eos legere aperiri facilisi in.',
    bgColor: 'bg-blue-400',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'kiddie-hero');

  return (
    <div className="flex flex-col items-center">
      <section
        className="w-full bg-white relative"
        style={{
          backgroundImage: "url('/lined-paper-bg.png')",
          backgroundRepeat: 'repeat',
        }}
      >
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center py-12 md:py-24 gap-8">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              Welcome to Kippu Tales!
            </h1>
            <p className="text-4xl md:text-6xl font-bold text-primary mt-2">
              Play, learn
              <br />
              and grow together.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/library">Comenzar Aventura</Link>
            </Button>
          </div>
          <div className="relative h-64 md:h-96">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-contain"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Why Love Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`w-24 h-24 rounded-full flex items-center justify-center ${feature.bgColor}`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mt-4 mb-2 text-gray-700">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <UploadButton />
    </div>
  );
}
