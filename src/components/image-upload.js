import { CldImage } from 'next-cloudinary';
import { useCloudinaryUpload } from '../hooks/useCloudinaryUpload';
import { useState } from 'react';

export default function ImageUpload() {
  const { uploadImage, uploading, error } = useCloudinaryUpload();
  const [imageUrl, setImageUrl] = useState(null);
  const [publicId, setPublicId] = useState(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const result = await uploadImage(file);
    if (result) {
      setImageUrl(result.secure_url);
      setPublicId(result.public_id);
    }
  };

  return (
    <div className="space-y-4">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={uploading}
        className="block w-full text-sm text-gray-500 
                   file:mr-4 file:py-2 file:px-4 
                   file:rounded-md file:border-0 
                   file:text-sm file:font-semibold 
                   file:bg-blue-50 file:text-blue-700 
                   hover:file:bg-blue-100"
      />
      
      {uploading && <p>Uploading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      
      {publicId && (
        <CldImage
          width="600"
          height="400"
          src={publicId}
          sizes="(max-width: 768px) 100vw, 600px"
          alt="Uploaded image"
          className="rounded-lg shadow-md"
        />
      )}
    </div>
  );
}