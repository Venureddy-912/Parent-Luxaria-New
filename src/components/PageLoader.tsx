export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ECF0F1]">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#2C3E50] border-t-[#F39C12] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#34495E]">Loading...</p>
      </div>
    </div>
  );
}
