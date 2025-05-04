import React from "react";

const MediaUpload = ({ setMedia }) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMedia(file);
    }
  };

  return (
    <div className="form-group mb-3">
      <label htmlFor="mediaUpload"><strong>Upload Media (Image/Video)</strong></label>
      <input
        type="file"
        accept="image/*,video/*"
        className="form-control"
        id="mediaUpload"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default MediaUpload;
