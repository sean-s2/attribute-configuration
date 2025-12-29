function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
        Sync
      </p>
    </div>
  );
}

function SelectListItem() {
  return (
    <div className="bg-[#1570ef] relative shrink-0 w-full" data-name="Select List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#4b5565] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Clear Access Token
      </p>
    </div>
  );
}

function SelectListItem1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Select List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#f04438] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Remove
      </p>
    </div>
  );
}

function SelectListItem2() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Select List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

export default function SelectList() {
  return (
    <div className="relative rounded-[8px] size-full" data-name="Select List">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <SelectListItem />
        <SelectListItem1 />
        <SelectListItem2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(81,88,112,0.15)]" />
    </div>
  );
}