import Image from 'next/image'

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}


const YouTubeEmbed = ({ url, caption }) => {
  // Extract video ID from URL
  const videoId = url.split('v=')[1]?.split('&')[0] || url.split('/').pop();
  if (!videoId) {
    console.error('Invalid YouTube URL:', url);
    return null;
  }

  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div className="my-8">
      <div className="relative pt-[56.25%]">
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src={embedUrl}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      {caption && <p className="text-sm text-gray-500 mt-2">{caption}</p>}
    </div>
  );
};

export const ptComponents = {
  style: {
    h6: ({ children }) => <h6 className="mt-8 mb-4 text-xl font-semibold text-black">{children}</h6>,
    h5: ({ children }) => <h5 className="mt-8 mb-4 text-2xl font-semibold text-black">{children}</h5>,
    h4: ({ children }) => <h4 className="mt-8 mb-4 text-3xl font-semibold text-black">{children}</h4>,
    h3: ({ children }) => <h3 className="mt-12 mb-8 text-4xl font-bold text-[#43b75d]">{children}</h3>,
    h2: ({ children }) => <h2 className="mt-12 mb-8 text-5xl font-bold text-black">{children}</h2>,
    h1: ({ children }) => <h1 className="mt-16 mb-10 text-6xl font-bold text-black">{children}</h1>,
    normal: ({ children }) => <p className="text-lg leading-relaxed text-[#71737c] my-8">{children}</p>,
  },
  types: {
    image: ({ value }) => (
      <div className="my-12">
        <Image
          alt=""
          height={500}
          width={900}
          className='rounded-2xl shadow-lg'
          loading='lazy'
          src={value}
        />
      </div>
    ),
    youtube: ({ value }) => <YouTubeEmbed {...value} />,
    span: ({ children }) => <span className="text-lg text-[#71737c]">{children}</span>,
  },
  marks: {
    em: ({ children }) => <em className="text-lg italic text-[#71737c]">{children}</em>,
    strong: ({ children }) => <strong className="text-lg font-bold text-black">{children}</strong>,
    link: ({ value, children }) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
      return (
        <a 
          href={value?.href} 
          className="text-[#43b75d] font-medium underline hover:text-[#3a9f51] transition-colors" 
          target={target} 
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      )
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-6 mb-8 ml-8 space-y-2 list-disc text-lg text-[#71737c]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mt-6 mb-8 ml-8 space-y-2 list-decimal text-lg text-[#71737c]">
        {children}
      </ol>
    ),
  },
}

export function firstLetterCap(string) {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}