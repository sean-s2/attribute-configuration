function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#4b5565] text-[14px] text-nowrap">GROUP</p>
    </div>
  );
}

function SelectListItem() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Select List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] py-[8px] relative w-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}

function SelectListItem1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Select List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] py-[8px] relative w-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[#9aa4b2] text-[14px] text-nowrap">Label</p>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#4b5565] text-[14px] text-nowrap">GROUP</p>
    </div>
  );
}

function SelectListItem2() {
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

export default function SelectList() {
  return (
    <div className="relative rounded-[8px] size-full" data-name="Select List">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <SelectListItem />
        <SelectListItem1 />
        <SelectListItem1 />
        <SelectListItem2 />
        <SelectListItem1 />
        <SelectListItem1 />
        <SelectListItem1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_0px_rgba(81,88,112,0.15)]" />
    </div>
  );
}