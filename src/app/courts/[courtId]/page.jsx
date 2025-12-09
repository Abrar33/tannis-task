import CourtProfileView from "@/views/Courts/Profile/CourtProfileView";

export default async function CourtProfilePage({ params }) {

    const resolvedParams = await params;

    return <CourtProfileView courtId={resolvedParams.courtId} />;
}
