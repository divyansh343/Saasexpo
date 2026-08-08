import Image from "next/image"

export default function CoachingGrid() {
  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
        {/* Momentum card - large on all screens */}
        <div className="relative bg-stone-100 rounded-xl overflow-hidden lg:col-span-8 h-[300px] md:h-[350px]">
          <div className="absolute bottom-0 left-0 p-6 max-w-[60%] z-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Momentum from day 1</h2>
            <p className="text-gray-700">
              Your coach will help you identify small wins to build momentum, starting from the first session.
            </p>
          </div>
          <div className="absolute bottom-6 left-6 bg-amber-600 rounded-full p-2 z-10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M15 7C15 9.20914 13.2091 11 11 11C8.79086 11 7 9.20914 7 7C7 4.79086 8.79086 3 11 3C13.2091 3 15 4.79086 15 7Z"
                fill="white"
              />
              <path d="M11 13C7.13401 13 4 16.134 4 20H18C18 16.134 14.866 13 11 13Z" fill="white" />
            </svg>
          </div>
          {/* <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fnDDQxfItdqx5vQ203iQALJfUrwH8H.png"
            alt="Coach helping with momentum"
            fill
            className="object-cover"
          /> */}
        </div>

        {/* Get more done card */}
        <div className="bg-purple-300 rounded-xl p-6 flex flex-col justify-between lg:col-span-4 h-[300px] md:h-[350px]">
          <div className="flex justify-end">
            <div className="bg-purple-400 rounded-full p-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M17 4C17.5304 4 18.0391 4.21071 18.4142 4.58579C18.7893 4.96086 19 5.46957 19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6C5 5.46957 5.21071 4.96086 5.58579 4.58579C5.96086 4.21071 6.46957 4 7 4H17ZM7 2C5.93913 2 4.92172 2.42143 4.17157 3.17157C3.42143 3.92172 3 4.93913 3 6V20C3 21.0609 3.42143 22.0783 4.17157 22.8284C4.92172 23.5786 5.93913 24 7 24H17C18.0609 24 19.0783 23.5786 19.8284 22.8284C20.5786 22.0783 21 21.0609 21 20V6C21 4.93913 20.5786 3.92172 19.8284 3.17157C19.0783 2.42143 18.0609 2 17 2H7Z"
                  fill="white"
                />
                <path
                  d="M12 17C12.5523 17 13 16.5523 13 16C13 15.4477 12.5523 15 12 15C11.4477 15 11 15.4477 11 16C11 16.5523 11.4477 17 12 17Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Get more done, together</h2>
            <p className="text-gray-700">
              Join coach-hosted daily body doubling sessions to get more done than ever before.
            </p>
          </div>
        </div>

        {/* We'll do the remembering card */}
        <div className="bg-indigo-50 border border-indigo-200 text-indigo-950 rounded-xl p-6 flex flex-col justify-between lg:col-span-4 h-[280px] shadow-xs">
          <div className="flex justify-start">
            <div className="bg-indigo-600 rounded-full p-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM5 19V5H19V19H5Z"
                  fill="white"
                />
                <path
                  d="M7 7H9V9H7V7ZM11 7H17V9H11V7ZM7 11H9V13H7V11ZM11 11H17V13H11V11ZM7 15H9V17H7V15ZM11 15H17V17H11V15Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2 text-indigo-950">We'll do the remembering</h2>
            <p className="text-sm text-indigo-800">
              If you opt in, session summaries and action items are automatically generated so that you can focus on
              growing.
            </p>
          </div>
        </div>

        {/* Sustained results card */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 flex flex-col justify-between lg:col-span-4 h-[280px] shadow-xs">
          <div className="flex justify-start">
            <div className="bg-emerald-600 rounded-full p-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
                  fill="white"
                />
                <path d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z" fill="white" />
              </svg>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Sustained results</h2>
            <p className="text-slate-700">
              Your coach will help you uncover deeper motivations, so your results are sustained beyond your time
              together.
            </p>
          </div>
        </div>

        {/* No two paths card */}
        <div className="relative bg-white border border-slate-200 rounded-xl overflow-hidden lg:col-span-4 h-[280px] shadow-xs">
          <div className="absolute top-0 right-0 p-4 z-10">
            <div className="flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M19 3L5 3C3.89543 3 3 3.89543 3 5L3 19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z"
                  stroke="#333"
                  strokeWidth="2"
                />
                <path d="M9 9L15 15" stroke="#333" strokeWidth="2" />
                <path d="M15 9L9 15" stroke="#333" strokeWidth="2" />
              </svg>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 p-6 max-w-[90%] z-10">
            <h2 className="text-xl font-bold text-slate-900 mb-2">No two paths the same</h2>
            <p className="text-sm text-slate-700">
              You & your coach will co-design a tailored plan that fits into your life.
            </p>
            <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-xs">
              See if you're a fit →
            </button>
          </div>
          {/* <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fnDDQxfItdqx5vQ203iQALJfUrwH8H.png"
            alt="Coach helping with tailored plan"
            fill
            className="object-cover"
          /> */}
        </div>
      </div>
    </div>
  )
}
