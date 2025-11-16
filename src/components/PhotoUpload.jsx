import { toast } from "react-toastify";
import image_upload from '../assets/upload_area.png'
import { useContext, useEffect, useState } from "react";
import {findDiseaseByName} from "../assets/diseases.js"
import React from "react";
import { DiesContext } from "../context/DiseaseContext.jsx";
const PhotoUpload = () => {

      const [image1, setImage1] = useState(false);
      const {diseaseName, setDiseaseName,diseaseInfo, setDiseaseInfo} = useContext(DiesContext)
     
    const onSubmitHandler = async (e) => {
        e.preventDefault();

        if (!image1) {
            setDiseaseName("")
            toast.error("Please select an image first!");
             return;
        }

        try{
             const formData = new FormData()
             image1 && formData.append("image1",image1)
             toast.success("Uploaded Successfully!!!");
             setImage1("");
             
             
             //use the link here for
             //  setDiseaseName("Bacterial Spot")
           }

        catch(err){
             toast.error(err.message)
        }
}

useEffect(() => {
    if (diseaseName) {
        const result = findDiseaseByName(diseaseName);
        setDiseaseInfo(result.solution);
    }
}, [diseaseName]);



    return (
        <div className=''>
              <form onSubmit={onSubmitHandler}  className="flex flex-col w-full items-center bg-black py-6">
                 <div className="">
                    <p className="text-white text-2xl mb-4">UPLOAD YOUR IMAGE HERE</p>
                    <label htmlFor="image1" className="flex justify-center">
                       <img className="w-40 rounded-2xl" src={!image1 ? image_upload : URL.createObjectURL(image1)} alt="" />
                       <input onChange={(e) => setImage1(e.target.files[0])} type="file" id="image1" hidden />
                    </label>
                 </div>
                <button type="submit" className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-white hover:font-bold hover:text-black">
                    <p className="text-[15px]">UPLOAD</p>
                </button>
              </form>
        </div>
    );
};

export default PhotoUpload;