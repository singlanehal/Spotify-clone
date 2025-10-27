/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import { url } from "../App";

const AddSong = () => {
  const [image, setImage] = useState(null);
  const [song, setSong] = useState(null);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [album, setAlbum] = useState("none");
  const [albumData, setAlbumData] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch albums if required (optional)
  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const res = await axios.get(`${url}/api/album/list`);
        setAlbumData(res.data.albums || []);
      } catch (err) {
        console.error("Error fetching albums:", err);
      }
    };
    fetchAlbums();
  }, []);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // ✅ Basic validation before upload
    if (!song || !image || !name || !desc) {
      toast.error("Please fill all fields and upload both files!");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("desc", desc);
      formData.append("album", album);
      formData.append("image", image);
      formData.append("audio", song);

      console.log("Uploading to:", `${url}/api/song/add`);

      const response = await axios.post(`${url}/api/song/add`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Response:", response.data);

      if (response.data.success) {
        toast.success("✅ Song added successfully!");
        setName("");
        setDesc("");
        setAlbum("none");
        setImage(null);
        setSong(null);
      } else {
        toast.error(response.data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error:", error.response ? error.response.data : error.message);
      toast.error("Server error! Please check backend logs.");
    }
    setLoading(false);
  };

  const loadAlbumData = async () => {
    try{
        const response = await axios.get(`${url}/api/album/list`);
        if(response.data.success){
            setAlbumData(response.data.albums);

        }else{
            toast.error("unable to load albums data");
        }
    }catch(error){
        toast.error('error occured');
    }
  }

  useEffect(()=>{
    loadAlbumData();
  },[])

  return loading ? (
    <div className="grid place-items-center min-h-[80vh]">
      <div className="w-16 h-16 border-4 border-gray-300 border-t-green-600 rounded-full animate-spin"></div>
    </div>
  ) : (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-start gap-8 text-gray-700"
    >
      {/* Upload Section */}
      <div className="flex gap-8">
        {/* Song upload */}
        <div className="flex flex-col gap-4">
          <p>Upload song</p>
          <input
            onChange={(e) => setSong(e.target.files[0])}
            type="file"
            id="song"
            accept="audio/*"
            hidden
          />
          <label htmlFor="song">
            <img
              src={song ? assets.upload_added : assets.upload_song}
              alt="Upload song"
              className="w-24 cursor-pointer"
            />
          </label>
        </div>

        {/* Image upload */}
        <div className="flex flex-col gap-4">
          <p>Upload image</p>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            accept="image/*"
            hidden
          />
          <label htmlFor="image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt="Upload artwork"
              className="w-24 cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Song name */}
      <div className="flex flex-col gap-2.5">
        <p>Song name</p>
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          placeholder="Type song name"
          type="text"
          className="bg-transparent outline-green-600 border-2 border-gray-400 p-2.5 w-[max(40vw,250px)]"
        />
      </div>

      {/* Description */}
      <div className="flex flex-col gap-2.5">
        <p>Song description</p>
        <input
          onChange={(e) => setDesc(e.target.value)}
          value={desc}
          placeholder="Type song description"
          type="text"
          className="bg-transparent outline-green-600 border-2 border-gray-400 p-2.5 w-[max(40vw,250px)]"
        />
      </div>

      {/* Album Selection */}
      <div className="flex flex-col gap-2.5">
        <p>Album</p>
        <select
          onChange={(e) => setAlbum(e.target.value)}
          value={album}
          className="bg-transparent outline-green-600 border-2 border-gray-400 p-2.5 w-[150px]"
        >
          <option value="none">None</option>
          {albumData.map((item, idx) => (
            <option key={idx} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className="text-base bg-black text-white py-2.5 px-14 cursor-pointer rounded-md hover:bg-gray-800 transition-all"
      >
        ADD
      </button>
    </form>
  );
};

export default AddSong;
