'use client'
import { Button } from '@/shadcn/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shadcn/ui/card';
import { Checkbox } from '@/shadcn/ui/checkbox';
import { Input } from '@/shadcn/ui/input';
import { Label } from '@/shadcn/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shadcn/ui/select';
import { Textarea } from '@/shadcn/ui/textarea';
import { supabase } from '@/utils/supabase/supabase';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useCloudinaryUpload } from '@/utils/hooks/useCloudinaryUpload';

const AddToolPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    short_description: '',
    description: '',
    headline: '',
    url: '',
    banner_url: '',
    logo_url: '',
    category_id: null,
    task_id: null,
    tags: [],
    features: [],
    pricing_type: 'free',
    verified: false,
    flames: 0,
    stars: 0,
    pros: [],
    cons: [],
  });

  const [categories, setCategories] = useState([])
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestDetails, setRequestDetails] = useState(null);
  const { uploadImage, uploading } = useCloudinaryUpload();

  useEffect(() => {
    const fetchCategories = async () => {
      const { data, error } = await supabase.from('categories').select('*')
      if (error) {
        console.error('Error fetching categories:', error)
        setStatus({ type: 'error', message: 'Failed to fetch categories' })
      } else {
        setCategories(data)
      }
    }

    const fetchTasks = async () => {
      const { data, error } = await supabase.from('tasks').select('*')
      if (error) {
        console.error('Error fetching tasks:', error)
        setStatus({ type: 'error', message: 'Failed to fetch tasks' })
      } else {
        setTasks(data)
      }
    }

    fetchCategories()
    fetchTasks()
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleArrayChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = async (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    

    try {
      const result = await uploadImage(file);
      if (result) {
        setFormData(prev => ({
          ...prev,
          [field]: result.secure_url,
        }));
        setStatus({ type: 'success', message: `${field === 'logo_url' ? 'Logo' : 'Banner'} uploaded successfully` });
      }
    } catch (error) {
      console.error(`Error uploading ${field}:`, error);
      setStatus({ type: 'error', message: `Failed to upload ${field === 'logo_url' ? 'logo' : 'banner'}` });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setRequestDetails(null);
    
    try {
      setRequestDetails({
        status: 'Submitting',
        data: formData
      });
      
      const { data, error } = await supabase.from('tools').insert([formData]);
      
      if (error) {
        console.error('Error saving tool:', error);
        setStatus({ type: 'error', message: 'Failed to save tool' });
        setRequestDetails({
          status: 'Error',
          error: error.message,
          data: formData
        });
      } else {
        console.log('Tool saved successfully:', data);
        setStatus({ type: 'success', message: 'Tool saved successfully' });
        setRequestDetails({
          status: 'Success',
          response: data,
          data: formData
        });
        // Reset form
        setFormData({
          title: '',
          slug: '',
          short_description: '',
          description: '',
          headline: '',
          url: '',
          banner_url: '',
          logo_url: '',
          category_id: null,
          task_id: null,
          tags: [],
          features: [],
          pricing_type: 'free',
          verified: false,
          flames: 0,
          stars: 0,
          pros: [],
          cons: [],
        });
      }
    } catch (error) {
      console.error('Error saving tool:', error);
      setStatus({ type: 'error', message: 'An unexpected error occurred' });
      setRequestDetails({
        status: 'Error',
        error: error.message,
        data: formData
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid justify-items-center md:m-10 pt-10 w-full">
      <Card className="w-5/6 p-4">
        <CardHeader>
          <CardTitle>Add New Tool</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="short_description">Short Description</Label>
              <Textarea
                id="short_description"
                name="short_description"
                value={formData.short_description}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="headline">Headline</Label>
                <Input
                  id="headline"
                  name="headline"
                  value={formData.headline}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="url">URL</Label>
                <Input
                  id="url"
                  name="url"
                  value={formData.url}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="banner_upload">Banner Image</Label>
                <Input
                  id="banner_upload"
                  name="banner_upload"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'banner_url')}
                  disabled={uploading}
                />
                {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
                {formData.banner_url && (
                  <Image 
                    src={formData.banner_url} 
                    alt="Banner preview" 
                    width={200}
                    height={100}
                    className="mt-2 max-w-xs object-cover rounded-md"
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="logo_upload">Logo Image</Label>
                <Input
                  id="logo_upload"
                  name="logo_upload"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'logo_url')}
                  disabled={uploading}
                />
                {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
                {formData.logo_url && (
                  <Image 
                    src={formData.logo_url} 
                    alt="Logo preview" 
                    width={100}
                    height={100}
                    className="mt-2 max-w-xs object-contain rounded-md"
                  />
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category_id">Category</Label>
                <Select name="category_id" onValueChange={(value) => handleChange({ target: { name: 'category_id', value } })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={null}>Select a category</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="task_id">Task</Label>
                <Select name="task_id" onValueChange={(value) => handleChange({ target: { name: 'task_id', value } })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a task" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={null}>Select a task</SelectItem>
                    {tasks.map((task) => (
                      <SelectItem key={task.id} value={task.id}>{task.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, index) => (
                  <div key={index} className="flex items-center bg-gray-100 border border-gray-300 px-3 py-1">
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleArrayChange('tags', formData.tags.filter((_, i) => i !== index))}
                      className="ml-2 text-gray-500 hover:text-red-500"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <Input
                id="tags"
                placeholder="Add a tag and press Enter"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const newTag = e.target.value.trim();
                    if (newTag && !formData.tags.includes(newTag)) {
                      handleArrayChange('tags', [...formData.tags, newTag]);
                      e.target.value = '';
                    }
                  }
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="features">Features</Label>
              <div className="flex flex-wrap gap-2">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex items-center bg-gray-100 border border-gray-300 px-3 py-1">
                    <span>{feature}</span>
                    <button
                      type="button"
                      onClick={() => handleArrayChange('features', formData.features.filter((_, i) => i !== index))}
                      className="ml-2 text-gray-500 hover:text-red-500"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <Input
                id="features"
                placeholder="Add a feature and press Enter"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const newFeature = e.target.value.trim();
                    if (newFeature && !formData.features.includes(newFeature)) {
                      handleArrayChange('features', [...formData.features, newFeature]);
                      e.target.value = '';
                    }
                  }
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pricing_type">Pricing Type</Label>
              <Select name="pricing_type" onValueChange={(value) => handleChange({ target: { name: 'pricing_type', value } })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select pricing type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="freemium">Freemium</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="verified"
                name="verified"
                checked={formData.verified}
                onCheckedChange={(checked) => handleChange({ target: { name: 'verified', value: checked } })}
              />
              <Label htmlFor="verified">Verified</Label>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="flames">Flames</Label>
                <Input
                  type="number"
                  id="flames"
                  name="flames"
                  value={formData.flames}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stars">Stars</Label>
                <Input
                  type="number"
                  id="stars"
                  name="stars"
                  value={formData.stars}
                  onChange={handleChange}
                  min={0}
                  max={5}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pros">Pros</Label>
              <div className="flex flex-wrap gap-2">
                {formData.pros.map((pro, index) => (
                  <div key={index} className="flex items-center bg-gray-100 border border-gray-300 px-3 py-1">
                    <span>{pro}</span>
                    <button
                      type="button"
                      onClick={() => handleArrayChange('pros', formData.pros.filter((_, i) => i !== index))}
                      className="ml-2 text-gray-500 hover:text-red-500"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <Input
                id="pros"
                placeholder="Add a pro and press Enter"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const newPro = e.target.value.trim();
                    if (newPro && !formData.pros.includes(newPro)) {
                      handleArrayChange('pros', [...formData.pros, newPro]);
                      e.target.value = '';
                    }
                  }
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cons">Cons</Label>
              <div className="flex flex-wrap gap-2">
                {formData.cons.map((con, index) => (
                  <div key={index} className="flex items-center bg-gray-100 border border-gray-300 px-3 py-1">
                    <span>{con}</span>
                    <button
                      type="button"
                      onClick={() => handleArrayChange('cons', formData.cons.filter((_, i) => i !== index))}
                      className="ml-2 text-gray-500 hover:text-red-500"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <Input
                id="cons"
                placeholder="Add a con and press Enter"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const newCon = e.target.value.trim();
                    if (newCon && !formData.cons.includes(newCon)) {
                      handleArrayChange('cons', [...formData.cons, newCon]);
                      e.target.value = '';
                    }
                  }
                }}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit">Save Tool</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="w-1/2 p-4">
        {/* Additional content or preview can be added here */}
      </div>
    </div>
  );
};

export default AddToolPage;