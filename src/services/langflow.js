const apiUrl = import.meta.env.VITE_LANGFLOW_API_URL;
const apiKey = import.meta.env.VITE_LANGFLOW_API_KEY;

export const runLangflow = async (inputValue) => {
    try {
        const payload = {
            "output_type": "chat",
            "input_type": "chat",
            "input_value": inputValue,
            "session_id": crypto.randomUUID()
        };

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                "x-api-key": apiKey
            },
            body: JSON.stringify(payload)
        };

        const response = await fetch(apiUrl, options);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        console.error('Error running Langflow:', error);
        throw error;
    }
};
