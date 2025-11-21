import React, { useState } from "react";
import { ImCross } from "react-icons/im";

const ImageUpload = ({ register, watch, setValue }) => {
  const [preview, setPreview] = useState(null);
  const imageFile = watch("image");

  React.useEffect(() => {
    if (imageFile && imageFile[0]) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(imageFile[0]);
    } else {
      setPreview(null);
    }
  }, [imageFile]);

  const removeImage = () => {
    setPreview(null);
    setValue("image", null);
  };

  return (
    <div className="flex flex-col border-b pb-4 border-gray-400">
      <label className="font-semibold text-gray-700 mb-2">Photo</label>
      <label
        htmlFor="image-upload"
        className="cursor-pointer w-40 h-40 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center text-gray-500 hover:border-purple-500 hover:text-purple-500 transition-colors duration-200 overflow-hidden relative"
      >
        {preview ? (
          <>
            <img
              src={preview}
              alt="preview"
              className="w-full h-full object-cover"
            />
            <span
              onClick={(e) => {
                e.stopPropagation();
                removeImage();
              }}
              className="absolute top-1 right-1 bg-gray-200 rounded-full p-1 cursor-pointer hover:bg-red-500 hover:text-white"
            >
              <ImCross size={14} />
            </span>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <span className="text-sm text-center">Click to upload</span>
          </div>
        )}

        <input
          id="image-upload"
          type="file"
          accept="image/*"
          {...register("image")}
          className="hidden"
        />
      </label>
    </div>
  );
};

export default ImageUpload;
