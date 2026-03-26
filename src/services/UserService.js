import axios from './customize-axios';
const fetchAllUsers = async (page) => {
    try {
        const response = await axios.get(`/api/users?page=${page}`,
            {
                headers: {
                    "x-api-key": "reqres_32cd1b3334d54f459dfbb593571ea0cd"
                }
            }
        )
        return response.data;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
}

export { fetchAllUsers };