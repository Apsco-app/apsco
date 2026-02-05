import axios from 'axios';

export const uploadAndVerifyDocument = async (uri) => {
  const formData = new FormData();

  formData.append('file', {
    uri,
    type: 'image/jpeg',
    name: 'slip.jpg'
  });

  const response = await axios.post(
    "http://192.168.1.2:8000/api/v1/verify-slip",
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }
  );

  return response.data;
};
