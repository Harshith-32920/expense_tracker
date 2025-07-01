import axiosInstance from "./axiosInstance";

const uploadImage = async(imageFile) => {
    try {
        const formData = new FormData();
        //append the image file to the form data
        formData.append('image', imageFile);
        //upload the image to the server
        const response = await axiosInstance.post("/upload/image", formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
        //return the image url
        return response.data;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
}

export default uploadImage;






