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
    h6: ({ children }) => <h6 className="mt-8 mb-4 text-xl text-black">{children}</h6>,
    h5: ({ children }) => <h5 className="mt-8 mb-4 text-2xl text-black">{children}</h5>,
    h4: ({ children }) => <h4 className="mt-8 mb-4 text-3xl text-black">{children}</h4>,
    h3: ({ children }) => <h3 className="mt-10 mb-6 text-6xl text-[#43b75d]">{children}</h3>,
    h2: ({ children }) => <h2 className="mt-10 mb-6 text-5xl text-black">{children}</h2>,
    h1: ({ children }) => <h1 className="mt-12 mb-8 text-6xl text-black">{children}</h1>,
    normal: ({ children }) => <p className="text-[#71737c] mb-6">{children}</p>,
  },
  types: {
    image: ({ value }) => (
      <Image
        alt=""
        height={500}
        width={900}
        className='my-10 rounded-2xl'
        loading='lazy'
        src={value}
      />
    ),
    youtube: ({ value }) => <YouTubeEmbed {...value} />,
    span: ({ children }) => <span className="text-[#71737c]">{children}</span>,
  },
  marks: {
    em: ({ children }) => <em className="text-[#71737c]">{children}</em>,
    strong: ({ children }) => <strong className="text-black font-bold">{children}</strong>,
    link: ({ value, children }) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
      return (
        <a href={value?.href} className="text-[#43b75d] font-medium underline" target={target} rel={target === '_blank'}>
          {children}
        </a>
      )
    },
  },
  list: {
    bullet: ({ children }) => <ul className="mt-4 mb-6 ml-6 list-disc text-[#71737c]">{children}</ul>,
    number: ({ children }) => <ol className="mt-4 mb-6 ml-6 list-decimal text-[#71737c]">{children}</ol>,
  },
}
