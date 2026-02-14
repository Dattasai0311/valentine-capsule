import { picture } from 'framer-motion/client';
import Capsule from '../../components/Capsule';
import MemoryGallery, { MemoryItem } from '../../components/MemoryGallery';

const MEMORIES: MemoryItem[] = [
  {
    id: '1',
    type: 'video',
    src: '/memories/concert.MP4',
    description: "That night that I called you cute but you were too drunk to accept it😂",
    width: 480,
    height: 848,
  },
  {
    id: '2',
    type: 'image',
    src: '/memories/pic1.jpg',
    description: "Your school id picture that i love and use as my wallpaper to see your face every morning❤️",
    width: 685,
    height: 864,
  },
  {
    id: '3',
    type: 'image',
    src: '/memories/pic2.JPG',
    description: "The afternoon when you casually took apart a pine code with atmost dedication😂",
    width: 2160,
    height: 3840,
  },
  {
    id: '4',
    type: 'image',
    src: '/memories/pic3.JPG',
    description: "Just you being all cute and happy on a random walk😍",
    width: 2160,
    height: 3840,
  },
  {
    id: '5',
    type: 'image',
    src: '/memories/pic4.PNG',
    description: "You're in torrence and I couldn't help but smile and just stare at you sleep so peacefully👀",
    width: 1080,
    height: 2400,
  },
  {
    id: '6',
    type: 'image',
    src: '/memories/pic5.PNG',
    description: "Our usual phone call screenshots that I love to look at because of how cute you look in them🥹",
    width: 1206,
    height: 2622,
  },
  {
    id: '7',
    type: 'image',
    src: '/memories/pic6.JPG',
    description: "Another time when I couldn't stop myself from taking a picture of you because you looked so cute and peaceful while sleeping🥹",
    width: 1153,
    height: 2048,
  },
  {
    id: '8',
    type: 'image',
    src: '/memories/pic7.PNG',
    description: "A screenshot of our call that I took just to say that you're showing off🤣 when you were clearly just trying to set your hair!",
    width: 1080,
    height: 2400,
  },
  {
    id: '9',
    type: 'image',
    src: '/memories/pic8.JPG',
    description: "Our trip to yosemite when i didn't move an inch for so long just so that you wouldn't move from my shoulder",
    width: 1080,
    height: 1920,
  },
  {
    id: '10',
    type: 'image',
    src: '/memories/pic9.JPG',
    description: 'When your smile bought so much smiles to my face and so much warmth to my heart🥹',
    width: 1242,
    height: 2208,
  },
  {
    id: '11',
    type: 'image',
    src: '/memories/pic10.JPG',
    description: 'Us trying my method of taking candid pictures but you ended up looking cuter than I expected🙈',
    width: 828,
    height: 1104,
  },
  {
    id: '12',
    type: 'image',
    src: '/memories/pic11.JPG',
    description: 'Another time that I was able to capture your beauty and cuteness when you were being goofy💋',
    width: 4032,
    height: 3024,
  },
  {
    id: '13',
    type: 'image',
    src: '/memories/pic12.JPG',
    description: 'Me trying to take a picture of your tired face when you just wanted to watch some reels😂',
    width: 3264,
    height: 2448,
  },
  {
    id: '14',
    type: 'image',
    src: '/memories/pic13.JPG',
    description: "The selfie that captured you curly hair after a shower and I just couldn't stop staring at it",
    width: 900,
    height: 1600,
  },
  {
    id: '15',
    type: 'image',
    src: '/memories/pic14.JPG',
    description: 'When someone asks me to send your picture, this is the only one I need!',
    width: 1200,
    height: 1600,
  },
  {
    id: '16',
    type: 'image',
    src: '/memories/pic15.PNG',
    description: 'A random day of just blabbing with such cute expressions😚',
    width: 1080,
    height: 2400,
  },
  {
    id: '17',
    type: 'image',
    src: '/memories/pic16.jpg',
    description: 'When your smile outshined the background and made the whole picture look so bright and beautiful✨',
    width: 4284,
    height: 5712,
  },
  {
    id: '18',
    type: 'image',
    src: '/memories/pic17.PNG',
    description: 'The most recent screenshot that i took when you were just venting out all the things about you know who😂😂',
    width: 1206,
    height: 2622,
  },
  {
    id: '19',
    type: 'image',
    src: '/memories/pic19.JPG',
    description: "Just us trying to take a picture which ended up being one of my favourite picture!",
    width: 1200,
    height: 1599,
  },
  {
    id: '20',
    type: 'image',
    src: '/memories/pic20.PNG',
    description: 'When we were talking on call but you were just too focused on your food!🤣',
    width: 1080,
    height: 2400,
  },
  {
    id: '21',
    type: 'image',
    src: '/memories/pic21.jpg',
    description: "My favourite gift and favourite picture of all time that I'll always love so much! Thank you so much for doing this!",
    width: 1038,
    height: 1600,
  },
  {
    id: '22',
    type: 'image',
    src: '/memories/pic22.JPG',
    description: "I love you so much for letting me capture this moment! I'm the luckiest man alive!",
    width: 2160,
    height: 3840,
  },
  {
    id: '23',
    type: 'image',
    src: '/memories/pic18.JPG',
    description: 'Memory #18',
    width: 1152,
    height: 2048,
  },
];

const sortedMemories = [...MEMORIES].sort((a, b) => {
  const imageRankA = a.type === 'image' ? 0 : 1;
  const imageRankB = b.type === 'image' ? 0 : 1;
  if (imageRankA !== imageRankB) return imageRankA - imageRankB;

  const numberA = Number(a.src.match(/pic(\d+)/i)?.[1] ?? Number.MAX_SAFE_INTEGER);
  const numberB = Number(b.src.match(/pic(\d+)/i)?.[1] ?? Number.MAX_SAFE_INTEGER);
  return numberA - numberB;
});

const favoritePictureNumbers = new Set([3, 21, 22]);
const favoriteMemories = sortedMemories.filter((item) => {
  if (item.type !== 'image') return false;
  const pictureNumber = Number(item.src.match(/pic(\d+)/i)?.[1] ?? -1);
  return favoritePictureNumbers.has(pictureNumber);
});
const remainingMemories = sortedMemories.filter((item) => !favoriteMemories.includes(item));

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#050505] selection:bg-rose-500/30 pb-20">
      <div className="noise-bg" />
      
      {/* Background Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
         <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[120px] animate-pulse" />
         <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-rose-600/20 blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-24 md:py-32">
        
        {/* --- PART 1: HEADER --- */}
        <section className="mb-32 text-center">
          <div className="mb-6 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-rose-300">
              February 14, 2026
            </span>
          </div>
          
          <h1 className="bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-5xl font-bold text-transparent md:text-8xl tracking-tight">
            To my perfect Valentine!
          </h1>
          
          <div className="mt-8 mx-auto max-w-2xl text-lg text-white/70 md:text-xl font-light leading-relaxed">
            <p>
              I made this so that even when I'm not able to be there for you, a part of me always is 🫀.
              These are for you. To support you, to cheer you up, to remind you of how amazing you are, and to take you down our memory lane whenever you want. I love you more than words can say, and I hope this makes you feel that love every single time you see it. Happy Valentine's Day Talligaaduu!
            </p>
          </div>

          <div className="mt-16 flex justify-center">
            <div className="h-16 w-[1px] bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
          </div>
        </section>

        {/* --- PART 2: THE CAPSULES --- */}
        <div className="grid gap-8 max-w-2xl mx-auto mb-32">
          <Capsule
            title="When you are feeling low..."
            triggerPrompt="Antha cheppu!! omayyindiii?"
            gradient="bg-blue-500"
            letterContent={`Naa pottikanna!\n\nI know things might feel heavy right now. You migh feel like you're sinking. But I need you to remind youself of who you are. You survived 100% of your bad days. You have faced things that would break other people for sure, and you handled them with such grace and strength. You're soo strong! You have a mind that works in the most amazing way! You are more than capable of the situation you're going through right now! Don't let one bad moment or one bad day convince you into thinking you aren't. Kasta rest tesko! Call me! but don't you dare quit...I know you never will! That's one of the things that I love about you. I believe in you more than I believe in myself or anything else. Tomorrow is a new fight, and you're going to win it! I love you so much kannammaaa!`}
          />
          <Capsule
            title="When you miss me..."
            triggerPrompt="I miss you too babyluuu! Em miss avtunnav managurinchi?"
            gradient="bg-rose-500"
            letterContent={`Hey cutiepie!! I miss you too rawww, more than I can put into words. When everything feels too empty or the day feels too long, just close your eyes and think about all the moments we had! Even if it's just the daily ones! Remember the way that I hold you tight or hug you everytime you give do a long stretch! I am just a phone call away! I am just a text away! Even more! I'll always be right there in your heart. Don't be sad that we are far apart, we are closer that ever! Be happy that we have something so special that distance can't even change it! I love you so much and I can't wait to see you again and make more memories together!`}
          />
          <Capsule
            title="When you feel stressed..."
            triggerPrompt="Take a deep breath and tell me everything!"
            gradient="bg-amber-500"
            letterContent={`Bujjibabyyy! I know it might be overwhelming right now. But I promise you, it's going to be okay. In the complete year, this specific stress might not matter. But your peace of mind matters anytime of the year! Don't let the overwelming feeling get you down! Listen to that song that you love, or just lay down for a moment if you're home. This moment will pass!! Like every other thing that stressed you out! You're the strongest person in the entire world! You can handle this! I believe in you so much and I love you even more!!`}
          />
          <Capsule
            title="When you are doubting yourself..."
            triggerPrompt="Evad raa bokka ala ninnu feel ayye la chesindi?"
            gradient="bg-purple-500"
            letterContent={`Kanna!! Whoever made you feel like that is the biggest idiot in the complete world! I wish you could see through my eyes for just five minutes. If you could see yourself the way I see you, you would never doubt yourself again. You would see how your smile changes the energy in a room. You would see how kind your heart is. You would see how beautiful you are, even when you're just wearing a tee. You are my favorite person in the entire world. Don't you ever talk down to the person I love. Be kind to her. She deserves it morer than anyone else in the complete universe!`}
          />
        </div>

        {/* --- PART 3: THE MEMORY UNIVERSE --- */}
        <section className="pb-24">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Some of our Memories
            </h2>
            <p className="mt-4 text-white/50">{sortedMemories.length} moments that mean the world to me.</p>
          </div>

          <div className="mb-20">
            <h3 className="mb-6 text-center text-xl font-bold text-white md:text-2xl">
              Some of my favourite times of us together
            </h3>
            <MemoryGallery items={favoriteMemories} />
          </div>

          <div>
            <h3 className="mb-6 text-center text-xl font-bold text-white/90 md:text-2xl">
              Inka konni!
            </h3>
            <MemoryGallery items={remainingMemories} />
          </div>
        </section>

        <footer className="text-center text-sm text-white/20 pt-12 border-t border-white/5">
          <p>Counting forward and Forever yours.</p>
        </footer>
      </div>
    </main>
  );
}
