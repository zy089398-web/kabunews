type Props = {
  message?: string;
};

export default function LoadingSpinner({ message = '読み込み中...' }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-[#0F172A]/10" />
        <div className="absolute inset-0 rounded-full border-4 border-[#F59E0B] border-t-transparent animate-spin" />
      </div>
      <p className="text-sm text-[#0F172A]/50">{message}</p>
    </div>
  );
}
