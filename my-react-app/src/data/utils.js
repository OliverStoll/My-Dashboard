function getCurrentDateString(days_offset=0) {
    const date = new Date();
    date.setDate(date.getDate() - days_offset);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Ensure two digits
    const day = String(date.getDate()).padStart(2, '0'); // Ensure two digits

    return `${year}-${month}-${day}`;
}

async function getFirebaseEndpoint(data_ref) {
    const dbUrl = import.meta.env.VITE_FIREBASE_REALTIME_DB_URL;
    const endpoint = `${dbUrl}/${data_ref}.json`;
    try {
        const response = await fetch(endpoint);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return await response.text();
    } catch (error) {
        console.error("Error fetching data:", error);
        return null;
    }
}


export { getCurrentDateString, getFirebaseEndpoint };