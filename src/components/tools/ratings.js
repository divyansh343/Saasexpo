'use client'
import { useState } from 'react'
import { Star } from 'lucide-react'
import { supabase } from '@/utils/supabase/supabase'

export default function RatingComponent({ toolId }) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [message, setMessage] = useState('')

  const handleRating = async (value) => {
    setRating(value)
    setMessage('')
    
    const { data, error } = await supabase
      .from('ratings')
      .insert({ tool_id: toolId, rating: value })

    if (error) {
      console.error('Error submitting rating:', error)
      setMessage('Failed to submit rating. Please try again.')
    } else {
      setMessage('Rating recorded. Thank you for voting!')
    }
  }

  const activeRating = hoverRating || rating

  return (
    <div>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => handleRating(star)}
            className="p-1 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none"
            aria-label={`Rate ${star} stars`}
          >
            <Star
              className={`w-5 h-5 transition-colors ${
                star <= activeRating
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-slate-300 hover:text-slate-400'
              }`}
            />
          </button>
        ))}
      </div>
      {message && (
        <p className={`mt-2 text-xs font-medium ${message.includes('Failed') ? 'text-rose-600' : 'text-emerald-600'}`}>
          {message}
        </p>
      )}
    </div>
  )
}
