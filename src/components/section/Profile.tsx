export default function Profile() {
  return (
    // 프로젝트 목록·상세 페이지의 제목과 같은 모양
    <div className="flex w-full flex-col items-center gap-2 text-center break-keep">
      <h1 className="text-2xl leading-[1.4] font-semibold tracking-[-0.03em] text-balance text-primary sm:text-[1.75rem]">
        Sungmin Cho (조성민)
      </h1>
      <p className="text-sm leading-[1.5] text-secondary">Product Engineer</p>
    </div>
  );
}
