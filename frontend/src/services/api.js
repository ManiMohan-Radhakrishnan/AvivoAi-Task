import axios from 'axios';

const API_URL = 'https://dummyjson.com/users';
// const API_URL = 'http://localhost:3000/users';


export const fetchUsers = async () => {
    try {
        const response = await axios.get(API_URL);
        // return response.json();

        return response.data.users;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
};
