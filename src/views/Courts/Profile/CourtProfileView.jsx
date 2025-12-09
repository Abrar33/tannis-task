// src/views/CourtProfileWrapper.jsx
// This component manages data fetching and determines the role/view mode.
// NOTE: Change this to a Server Component if you prefer to keep fetching server-side.
'use client'
import { useGetCourtByIdQuery } from "@/markApi/CourtsApi";
import CourtFormView from "../CourtFormView"; 

// --- Configuration ---
// Assuming a way to get the role (e.g., from session/context)
const USER_ROLE = "user"; // Change to "admin" to test admin edit mode



// ----------------------------------------------------
// The exported function must now be the one managing the props.
// ----------------------------------------------------
export default  function CourtProfileView({ courtId }) {
    const { 
        data: courtDetails, 
        isLoading, 
        isFetching, 
        isError,
        error 
    } = useGetCourtByIdQuery(courtId);

    // 2. Handle Loading/Error States

    if (isLoading || isFetching) {
        return <div>Loading court details...</div>;
    }

    if (isError) {
        // Display a general error or the specific 404/Not Found message
        const errorMessage = error?.data?.title || "An unexpected error occurred.";
        return (
            <div style={{ padding: '20px', color: 'red' }}>
                <h2>{errorMessage}</h2>
                <p>{error?.data?.description || "Could not load court data."}</p>
            </div>
        );
    }
    
    // Fallback if data is null (should be caught by isError, but good practice)
    if (!courtDetails) {
        return <div>No court data available.</div>;
    }

    // 3. Render the final view com
    return (
        <CourtFormView 
            courtData={courtDetails} // The fetched data object
            role={USER_ROLE}         // Pass the determined user role
        />
    );
}