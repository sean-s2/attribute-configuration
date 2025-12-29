function Text() {
  return (
    <div className="h-[21px] relative shrink-0 w-[67.953px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[21px] left-0 text-[#9aa4b2] text-[14px] text-nowrap top-0" style={{ fontVariationSettings: "'opsz' 14" }}>
          Condition:
        </p>
      </div>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#ebe9fe] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[2px] relative rounded-[20px] shrink-0" data-name="Badge">
      <div className="flex flex-col font-['DM_Mono:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4a1fb8] text-[12px] text-center text-nowrap">
        <p className="leading-[18px]">Contractor</p>
      </div>
    </div>
  );
}

function Variable() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Variable">
      <Badge />
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="Text">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#121926] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        identityType equals
      </p>
      <Variable />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex h-[18.5px] items-start relative shrink-0" data-name="Text">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#9aa4b2] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        AND
      </p>
    </div>
  );
}

function Badge1() {
  return (
    <div className="bg-[#ebe9fe] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[2px] relative rounded-[20px] shrink-0" data-name="Badge">
      <div className="flex flex-col font-['DM_Mono:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4a1fb8] text-[12px] text-center text-nowrap">
        <p className="leading-[18px]">South America</p>
      </div>
    </div>
  );
}

function Variable1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Variable">
      <Badge1 />
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="Text">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#121926] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        division equals
      </p>
      <Variable1 />
    </div>
  );
}

function Badge2() {
  return (
    <div className="bg-[#ebe9fe] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[2px] relative rounded-[20px] shrink-0" data-name="Badge">
      <div className="flex flex-col font-['DM_Mono:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4a1fb8] text-[12px] text-center text-nowrap">
        <p className="leading-[18px]">Engineering</p>
      </div>
    </div>
  );
}

function Variable2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Variable">
      <Badge2 />
    </div>
  );
}

function Text4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Text">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#121926] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        department equals
      </p>
      <Variable2 />
    </div>
  );
}

function Text5() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative">
        <Text1 />
        <Text2 />
        <Text3 />
        <Text2 />
        <Text4 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[21px] relative shrink-0 w-[988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text />
        <Text5 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[21px] relative shrink-0 text-[#9aa4b2] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
          Inherits From:
        </p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#121926] text-[14px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
          Contractors, South America
        </p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text6 />
        <Text7 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[46px] items-start left-0 top-0 w-[988px]" data-name="Container">
      <Container />
      <Container1 />
    </div>
  );
}

function ButtonsButton() {
  return (
    <div className="absolute content-stretch flex gap-[4px] items-center justify-center left-0 overflow-clip top-0" data-name="Buttons/Button">
      <p className="font-['DM_Sans:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#1570ef] text-[14px] text-nowrap">Edit Rule set</p>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute h-[21px] left-0 top-[58px] w-[84.938px]" data-name="Button">
      <ButtonsButton />
    </div>
  );
}

export default function Container3() {
  return (
    <div className="relative size-full" data-name="Container">
      <Container2 />
      <Button />
    </div>
  );
}