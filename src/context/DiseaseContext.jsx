import React from 'react';
import { createContext, useEffect, useState } from "react";


export const DiesContext = createContext();

//context provider
const DiesContextProvider = (props) => {
    const [diseaseName, setDiseaseName] = useState("");
    const [diseaseInfo, setDiseaseInfo] = useState("");

     const value = {diseaseName, setDiseaseName,diseaseInfo, setDiseaseInfo}
    return (
        <div>
            <DiesContext.Provider value={value}>{props.children}</DiesContext.Provider>
        </div>
    );
};

export default DiesContextProvider;