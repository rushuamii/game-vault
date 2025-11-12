import { useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

const ImageUpload = ({ images = [], onChange, maxImages = 5 }) => {
  const [previews, setPreviews] = useState(images);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Limit number of images
    if (previews.length + files.length > maxImages) {
      alert(`Maximum ${maxImages} images allowed`);
      return;
    }

    // Create preview URLs
    const newPreviews = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name
    }));

    const updatedPreviews = [...previews, ...newPreviews];
    setPreviews(updatedPreviews);
    onChange(updatedPreviews);
  };

  const removeImage = (index) => {
    const updatedPreviews = previews.filter((_, i) => i !== index);
    setPreviews(updatedPreviews);
    onChange(updatedPreviews);
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        Account Images (Max {maxImages})
      </label>

      {/* Upload Area */}
      <div className="relative">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={previews.length >= maxImages}
        />
        <div className={`
          border-2 border-dashed rounded-lg p-8 text-center transition-all
          ${previews.length >= maxImages 
            ? 'border-slate-700 bg-slate-800/30 cursor-not-allowed' 
            : 'border-slate-600 bg-slate-800/50 hover:border-purple-500 hover:bg-slate-800 cursor-pointer'
          }
        `}>
          <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <p className="text-slate-300 mb-1">
            {previews.length >= maxImages 
              ? `Maximum ${maxImages} images reached` 
              : 'Click or drag images to upload'
            }
          </p>
          <p className="text-slate-500 text-sm">
            PNG, JPG, GIF up to 5MB
          </p>
        </div>
      </div>

      {/* Preview Grid */}
      {previews.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {previews.map((item, index) => (
            <div
              key={index}
              className="relative group aspect-video bg-slate-900 rounded-lg overflow-hidden border border-slate-700"
            >
              <img
                src={item.preview || item}
                alt={`Preview ${index + 1}`}
                className="w-full h-full object-cover"
              />
              {/* Remove Button */}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
              {/* Primary Badge */}
              {index === 0 && (
                <div className="absolute top-2 left-2 bg-purple-500 text-white text-xs font-semibold px-2 py-1 rounded">
                  Primary
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {previews.length === 0 && (
        <div className="text-center py-8 bg-slate-900/30 rounded-lg border border-slate-700">
          <ImageIcon className="w-12 h-12 text-slate-600 mx-auto mb-2" />
          <p className="text-slate-400 text-sm">No images uploaded yet</p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
