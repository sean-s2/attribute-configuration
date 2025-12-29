function Heading() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['DM_Sans:Semibold',sans-serif] leading-[24px] left-0 not-italic text-[#121926] text-[16px] text-nowrap top-[0.5px]">Rule Sets</p>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-white border border-[#dde6f1] border-solid h-[39px] left-0 rounded-[8px] top-0 w-[82.828px]" data-name="Button">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[21px] left-[40.5px] text-[#4b5565] text-[14px] text-center text-nowrap top-[8px] translate-x-[-50%]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Default
      </p>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[#1570ef] h-[37px] left-[90.83px] rounded-[8px] shadow-[0px_1px_2px_0px_#dde6f1] top-px w-[140.344px]" data-name="Button">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[21px] left-[70.5px] text-[14px] text-center text-nowrap text-white top-[8px] translate-x-[-50%]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Contractors, NA
      </p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[16px] size-[16px] top-[10.5px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, #4B5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 3.33333V12.6667" id="Vector_2" stroke="var(--stroke-0, #4B5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-white border border-[#dde6f1] border-solid h-[39px] left-[239.17px] rounded-[8px] top-0 w-[143.719px]" data-name="Button">
      <Icon />
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[21px] left-[83px] text-[#4b5565] text-[14px] text-center text-nowrap top-[8px] translate-x-[-50%]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Add Rule Set
      </p>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute h-[18.5px] left-0 top-[3.5px] w-[71.547px]" data-name="Text">
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[21px] left-0 text-[#9aa4b2] text-[14px] top-[-1px] w-[72px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Condition:
      </p>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute h-[21px] left-[71.55px] top-[1.5px] w-[232.016px]" data-name="Text">
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] left-0 text-[#121926] text-[14px] top-[-1px] w-[233px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        identityType equals Contractor
      </p>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <Text />
      <Text1 />
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute h-[18.5px] left-0 top-[3.5px] w-[93.703px]" data-name="Text">
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[21px] left-0 text-[#9aa4b2] text-[14px] top-[-1px] w-[94px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Inherits From:
      </p>
    </div>
  );
}

function Text3() {
  return (
    <div className="absolute content-stretch flex h-[21px] items-start left-[93.7px] top-[1.5px] w-[52.914px]" data-name="Text">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#121926] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Default
      </p>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <Text2 />
      <Text3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Container1 />
      <Container2 />
    </div>
  );
}

export default function RuleSetSelector() {
  return (
    <div className="bg-white relative rounded-[8px] size-full" data-name="RuleSetSelector">
      <div aria-hidden="true" className="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start px-[17px] py-[16px] relative size-full">
          <Heading />
          <Container />
          <div className="bg-[#dde6f1] h-px shrink-0 w-full" />
          <Frame />
        </div>
      </div>
    </div>
  );
}