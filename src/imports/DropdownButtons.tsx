import svgPaths from "./svg-1bso93992p";

function ChevronDown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="chevron-down">
          <path clipRule="evenodd" d={svgPaths.p26a9e400} fill="var(--fill-0, #4B5565)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#4b5565] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Dropdown Label
      </p>
      <ChevronDown />
    </div>
  );
}

export default function DropdownButtons() {
  return (
    <div className="bg-white relative rounded-[8px] size-full" data-name="Dropdown Buttons">
      <div aria-hidden="true" className="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}