'use client'
import { useState } from 'react'
import { Star } from 'lucide-react'
import { supabase } from '@/utils/supabase/supabase'

export default function RatingComponent({ toolId }) {
  const [rating, setRating] = useState(0)

  const handleRating = async (value) => {
    setRating(value)
    // Implement rating logic here
    // For now, we'll just insert a new rating without user authentication
    const { data, error } = await supabase
      .from('ratings')
      .insert({ tool_id: toolId, rating: value })

    if (error) {
      console.error('Error submitting rating:', error)
    } else {
      console.log('Rating submitted successfully')
    }
  }

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-6 h-6 cursor-pointer ${
            star <= rating ? 'text-yellow-400' : 'text-gray-300'
          }`}
          onClick={() => handleRating(star)}
        />
      ))}
    </div>
  )
}