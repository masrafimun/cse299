import React from 'react';
import { useContext, useEffect, useState } from "react";
import { DiesContext } from '../context/DiseaseContext.jsx';

const Solution = () => {
     const {diseaseName, setDiseaseName,diseaseInfo, setDiseaseInfo} = useContext(DiesContext)
    return (
        diseaseName?(<div className=' container mx-auto pt-5 text-white text-2xl'>
            <h1 className='text-amber-700 pb-5'>Disease Name : <span className='text-white'>{diseaseName}</span> </h1>
            <h1 className='text-amber-700'>Seed treatment : <span className='text-white'>{diseaseInfo}</span></h1>
            <h1 className='pt-7 text-4xl text-center text-amber-700'>***SOLUTIONS ARE GIVEN PER HECTARE***</h1>
        </div> ):(
            <div className='container mx-auto text-center text-4xl text-amber-700 pt-6'>
                <p>NO DISEASE FOUND, YOUR CROPS ARE ABSOLUTELY FINE!!!</p>
            </div>
        )
        
    );
};

export default Solution;