'use client'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shadcn/ui/select'
import { useState } from 'react'


export default function CategoryFilter({ categories }) {
  const [selectedCategory, setSelectedCategory] = useState('')

  const handleCategoryChange = (value) => {
    setSelectedCategory(value)
    // Implement filtering logic here
  }

  return (
    <Select onValueChange={handleCategoryChange} value={selectedCategory}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select Category" />
      </SelectTrigger>
      <SelectContent>
        {categories.map((category) => (
          <SelectItem key={category.id} value={category.id.toString()}>
            {category.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
