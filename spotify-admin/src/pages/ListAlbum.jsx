/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { url } from "../App";
import axios from "axios";
import { toast } from "react-toastify";

const ListAlbum = () => {
  const [data, setData] = useState([]);

  const fetchAlbums = async () => {
    try {
      const response = await axios.get(`${url}/api/album/list`);
      if (response.data.success) {
        setData(response.data.albums);
      }
    } catch (error) {
      toast.error("Error occurred while fetching albums");
    }
  };

  const removeAlbum = async(id) => {
    try {
        const response = await axios.post(`${url}/api/album/remove`,{id});
        if(response.data.success){
            toast.success(response.data.message);
            await fetchAlbums();
        }
    } catch (error) {
        toast.error("Error occurred while fetching albums");
    }
  }

  useEffect(() => {
    fetchAlbums();
  }, []);

  return (
    <div className="p-5">
      <p className="text-xl font-semibold mb-4">All Albums List</p>

      <div>
        {/* Header Row */}
        <div className="sm:grid hidden grid-cols-[0.5fr_1fr_2fr_1fr_0.5fr] items-center gap-2.5 p-3 border border-gray-300 text-sm bg-gray-100 font-medium">
          <b>Image</b>
          <b>Name</b>
          <b>Description</b>
          <b>Album Colour</b>
          <b>Action</b>
        </div>

        {/* Album Rows */}
        {data.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-[1fr_1fr_1fr] sm:grid-cols-[0.5fr_1fr_2fr_1fr_0.5fr] items-center gap-2.5 p-3 border border-gray-300 text-sm"
          >
            <img className="w-12 h-12 object-cover rounded" src={item.image} alt={item.name} />
            <p>{item.name}</p>
            <p>{item.desc}</p>
            <input type="color" value={item.bgColour} readOnly />
            <p onClick={()=>removeAlbum(item._id)} className="cursor-pointer">x</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListAlbum;
