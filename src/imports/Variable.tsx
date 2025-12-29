import svgPaths from "./svg-77hwv8zbqv";

function FaSolidCircleXmark() {
  return (
    <div className="relative shrink-0 size-[8px]" data-name="FA/Solid/circle-xmark">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="FA/Solid/circle-xmark">
          <path d={svgPaths.p29d79a00} fill="var(--fill-0, #BDB4FE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#ebe9fe] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[2px] relative rounded-[20px] shrink-0" data-name="Badge">
      <div className="flex flex-col font-['DM_Mono:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4a1fb8] text-[12px] text-center text-nowrap">
        <p className="leading-[18px]">variable</p>
      </div>
      <FaSolidCircleXmark />
    </div>
  );
}

export default function Variable() {
  return (
    <div className="content-stretch flex items-start relative size-full" data-name="Variable">
      <Badge />
    </div>
  );
}