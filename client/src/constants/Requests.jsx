import axios from "axios";
import { TOKEN_KEY } from "./url";

// ALL REQUESTS
  // generic request (GET, POST, DELETE, PUT, PATCH)
  export const apiRequest = async (url, method, bodyData) => {
    try {
        const response = await axios({
            url,
            method:method,
            data: JSON.stringify(bodyData),
            headers: {
                'Content-Type': 'application/json',
                'x-api-key':localStorage[TOKEN_KEY]
            }
        });
        return response;
    } catch (error) {
        throw error;
    }
}