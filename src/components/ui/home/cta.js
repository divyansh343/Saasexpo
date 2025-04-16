import { Link } from 'lucide-react'
import Image from "next/image"

export default function PageFooter({ tools }) {
  return (
    <div className="flex flex-col items-center p-8 space-y-8">
      <hr className="my-8 border-gray-400" />
      <div className="grid grid-cols-4 md:grid-cols-12 gap-2">
        {tools.slice(0,18).map((tool, index) => (
          <div key={index} className="w-16 h-16 bg-gray-100 p-2 rounded-2xl">
            <Image
              src={tool.logo_url}
              alt="App Store Logo"
              width={100}
              height={100}
              className="mb-4"
            />
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center">
        <Image
          src="/images/logo.png"
          alt="App Store Logo"
          width={100}
          height={100}
          className="mb-4"
        />
        <h1 className="text-2xl font-bold text-center">
          Discover the SaaS
          <br /> From a place you can trust.
        </h1>
        <p className="max-w-xl mt-4 text-center prose prose-p text-gray-600">
          SaasExpo has been a trusted destination to discover and explore top-tier software solutions. We go beyond just being a marketplace.
        </p>
      </div>
    </div>
  )
}