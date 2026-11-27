import apiService from "../api/apiService";

//saveResumeAPI -called by userInput component when finish button is clicked

export const saveResumeAPI=async(resumeDetails)=>{
    return await apiService('POST',"/resumes",resumeDetails)
}

//getResumeAPI -called by view page(preview component) when view page is loaded

export const getResumeAPI=async(resumeId)=>{
    return await apiService('GET',`/resumes/${resumeId}`,{})
}
// getAllResumeAPI-called by all resumes component when component loaded
export const getAllResumeAPI=async()=>{
    return await apiService('GET',`/resumes`,{})
}

// deleteResumeAPI-called by all resumes component when delete button is clicked
export const deleteResumeAPI=async(resumeId)=>{
    return await apiService('DELETE',`/resumes/${resumeId}`,{})
}

// editResumeAPI-called by edit component when update button clicked

export const editResumeAPI=async(resumeId,resumeDetails)=>{
    return await apiService('PUT',`/resumes/${resumeId}`,resumeDetails)
}

// downloadResumeAPI-called by view component when download button is clicked.

export const downloadResumeAPI = async (resumeDetails) => {
    return await apiService('POST', '/downloads', resumeDetails)
}

// getAllDownloadsResumeAPI-called by all downloads component when component loaded
export const getAllDownloadsResumeAPI=async()=>{
    return await apiService('GET',`/downloads`,{})
}