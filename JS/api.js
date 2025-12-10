const API_URL = 'http://localhost:3000/api/gems';

const baseRequest = async ({ urlPath = "", method = "GET", body = null }) => {
    try {
        const reqParams = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        if (body) {
            reqParams.body = JSON.stringify(body);
        }

        const response = await fetch(`${API_URL}${urlPath}`, reqParams);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        if (method === 'DELETE') {
            return response;
        }

        return await response.json();

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    };
};

export const getAllGems = () => baseRequest({ method: "GET"});

export const createGem = (body) => baseRequest({ method: "POST", body});

export const updateGem = (id, body) => baseRequest({ urlPath: `/${id}`, method: "PUT", body})

export const deleteGem = (id) =>  baseRequest({urlPath: `/${id}`, method: "DELETE"});
