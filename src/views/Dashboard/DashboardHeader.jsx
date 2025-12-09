import { CheckCircle, Eye, Pencil } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

const DashboardHeader=()=> {

   const pathname = usePathname();
  const router = useRouter(); // Function to handle navigation

  const handlePostAvailabilityClick = () => {
    // 2. Use router.push() to navigate to the desired page
    router.push("/post-availability");
  };

  return (
    <header className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Dashboard
            </h1>
            <button
              onClick={handlePostAvailabilityClick}
              className="flex items-center bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-2xl text-sm sm:text-base"
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Post Availability
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white rounded-xl shadow-md border-2 border-emerald-500 gap-2">
            <p className="text-sm text-gray-600">
              Potter ipsum wand elf parchment wingardium.
            </p>
            <div className="flex">
              <div className="flex items-center bg-green-100 p-1 text-xs sm:text-sm text-emerald-500 font-semibold rounded">
                <CheckCircle className="w-4 h-4 mr-1" />
                <p className="px-1 border-r-2 border-gray-300">Available</p>
                <p className="px-1">Today, 10:00 PM - 11:00 PM</p>
              </div>
              <Pencil className="w-4 ml-2 text-gray-400" />
              <Eye className="w-4 ml-2 text-gray-400" />
            </div>
          </div>
        </header>
  );
}
export default DashboardHeader;