import CourtFormView from "../CourtFormView";
export default function AddCourtView() {
  return (
    <CourtFormView
      courtData={null} // Triggers Add Mode
      role="admin" // Enables editing/saving
    />
  );
}
