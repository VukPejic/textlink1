"use client";

const RootPage = () => {
    const handleDownload = async () => {
        try {
            const response = await fetch("/api/export-users");
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "users.xlsx";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } catch (error) {
            console.error("Download failed", error);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-900">
            <button 
                onClick={handleDownload} 
                className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
            >
                Download Users Excel
            </button>
        </div>
    );
};

export default RootPage;
