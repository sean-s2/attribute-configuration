import svgPaths from "../../imports/svg-6l289csqnn";
import imgImage24 from "figma:asset/7ad6dd95eab69978768b60bbe2c949fe2ea72304.png";
import { DropdownButton } from './ui/DropdownButton';
import { useState } from 'react';

// Logo and Nav Components
function PentaArc() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] flex h-[14.112px] items-center justify-center ml-[43.02%] mt-0 relative w-[16.064px]">
        <div className="flex-none h-[7.16px] rotate-[215.275deg] skew-x-[358.817deg] w-[14.465px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4648 7.15979">
            <path clipRule="evenodd" d={svgPaths.p11d2d780} fill="#FCAFC0" fillRule="evenodd" />
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[14.142px] items-center justify-center ml-[4.04%] mt-[0.21%] relative w-[16.052px]">
        <div className="flex-none h-[7.16px] rotate-[144.491deg] skew-x-[1.187deg] w-[14.464px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4639 7.15984">
            <path clipRule="evenodd" d={svgPaths.p18553280} fill="#FFBF3F" fillRule="evenodd" />
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[15.783px] items-center justify-center ml-[62.85%] mt-[35.62%] relative w-[11.333px]">
        <div className="flex-none h-[7.215px] rotate-[288.064deg] skew-x-[0.722deg] w-[14.339px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3391 7.21468">
            <path clipRule="evenodd" d={svgPaths.p7dea80} fill="#F67699" fillRule="evenodd" />
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] flex h-[15.783px] items-center justify-center ml-0 mt-[35.77%] relative w-[11.332px]">
        <div className="flex-none h-[7.215px] rotate-[71.941deg] skew-x-[359.278deg] w-[14.339px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.339 7.21469">
            <path clipRule="evenodd" d={svgPaths.p34103600} fill="#59CBE8" fillRule="evenodd" />
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] h-[7.087px] ml-[26.05%] mt-[75.12%] relative w-[14.583px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5833 7.08747">
          <path clipRule="evenodd" d={svgPaths.pf2a9330} fill="#2497FF" fillRule="evenodd" />
        </svg>
      </div>
    </div>
  );
}

function NavControl() {
  return (
    <div className="absolute left-[61px] size-[20px] top-[8.5px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <circle cx="10" cy="10" fill="#202939" r="7" />
        <path d={svgPaths.p1bff2380} fill="#CDD5DF" />
      </svg>
    </div>
  );
}

function LogoContainer() {
  return (
    <div className="h-[37px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-center justify-center pb-[8.5px] pl-0 pr-[1.25px] pt-0 relative size-full">
          <PentaArc />
          <NavControl />
        </div>
      </div>
    </div>
  );
}

// Menu Items
function MainMenuItem({ icon, isActive = false }: { icon: React.ReactNode; isActive?: boolean }) {
  return (
    <div className={`h-[80px] relative shrink-0 w-full ${isActive ? 'bg-[#202939]' : ''}`}>
      {isActive && (
        <div aria-hidden="true" className="absolute border-[#53b1fd] border-[0px_0px_0px_4px] border-solid inset-0 pointer-events-none" />
      )}
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
          {icon}
        </div>
      </div>
    </div>
  );
}

export function MenuContainer() {
  return (
    <div className="bg-sidebar content-stretch flex flex-col items-start justify-between px-0 py-[40px] relative shrink-0 w-[72px] z-[2]">
      <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full">
        <LogoContainer />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p8d373e} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          } />
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path clipRule="evenodd" d={svgPaths.p37c226b0} fill="white" fillRule="evenodd" />
            </svg>
          } />
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p18af9c00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          } />
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p20895840} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              <path d={svgPaths.p35063380} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              <path d={svgPaths.p2c0a4a00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              <path d={svgPaths.p1381ee80} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          } />
          <MainMenuItem isActive icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path clipRule="evenodd" d={svgPaths.p12c4c500} fill="white" fillRule="evenodd" />
            </svg>
          } />
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path clipRule="evenodd" d={svgPaths.p34e2fa00} fill="white" fillRule="evenodd" />
            </svg>
          } />
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p34bbf200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          } />
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path clipRule="evenodd" d={svgPaths.p3774d100} fill="white" fillRule="evenodd" />
            </svg>
          } />
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path clipRule="evenodd" d={svgPaths.p2d9d0a00} fill="white" fillRule="evenodd" />
            </svg>
          } />
          <MainMenuItem icon={
            <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
              <path clipRule="evenodd" d={svgPaths.p17926c00} fill="white" fillRule="evenodd" />
            </svg>
          } />
        </div>
      </div>
      <MainMenuItem icon={
        <svg className="shrink-0 size-[24px]" fill="none" viewBox="0 0 24 24">
          <path clipRule="evenodd" d={svgPaths.p12b97b80} fill="white" fillRule="evenodd" />
        </svg>
      } />
    </div>
  );
}

export function UtilityHeader() {
  return (
    <div className="bg-white h-[80px] relative shadow-[0px_2px_6px_0px_rgba(81,88,112,0.08),0px_4px_5.8px_0px_rgba(181,201,225,0.06)] shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[24px] relative size-full">
          {/* Breadcrumbs */}
          <div className="content-stretch flex gap-[4px] items-center">
            <svg className="shrink-0 size-[20px]" fill="none" viewBox="0 0 20 20">
              <path d={svgPaths.p12dcda00} stroke="#9AA4B2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            </svg>
            <svg className="shrink-0 size-[16px]" fill="none" viewBox="0 0 16 16">
              <path d={svgPaths.p163280} fill="#9AA4B2" />
            </svg>
            <div className="px-[8px] py-[4px] rounded-[6px]">
              <p className="font-['DM_Sans'] leading-[20px] text-[#717680] text-[14px]" style={{ fontWeight: 600 }}>Applications</p>
            </div>
            <div className="bg-[#fafcff] px-[8px] py-[4px] rounded-[6px]">
              <p className="font-['DM_Sans'] leading-[20px] text-[#1570ef] text-[14px]" style={{ fontWeight: 600 }}>[ClaritySecurityQA] Microsoft Entra ID</p>
            </div>
          </div>

          {/* User Options */}
          <div className="content-stretch flex gap-[12px] items-center">
            <svg className="shrink-0 size-[20px]" fill="none" viewBox="0 0 20 20">
              <path d={svgPaths.p2265bd00} fill="#9AA4B2" />
            </svg>
            <div className="flex gap-[4px] items-center font-['DM_Sans'] text-[#9aa4b2] text-[12px]" style={{ fontWeight: 600 }}>
              <p>Welcome</p>
              <p>[User Name]</p>
            </div>
            <div className="flex items-center gap-1">
              <div className="rounded-[999px] size-[32px] flex items-center justify-center" style={{ backgroundImage: "linear-gradient(142.117deg, rgb(246, 118, 153) 14.532%, rgb(36, 151, 255) 85.707%)" }}>
                <p className="font-['Inter'] text-[#f9fafb] text-[12px]" style={{ fontWeight: 600 }}>CS</p>
              </div>
              <svg className="shrink-0 size-[20px]" fill="none" viewBox="0 0 20 20">
                <path d={svgPaths.p358e8480} fill="#9AA4B2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PageHeaderSection() {
  const [selectedAction, setSelectedAction] = useState('');

  const handleActionSelect = (action: string) => {
    // Handle action selection
    switch (action) {
      case 'sync':
        console.log('Sync action triggered');
        break;
      case 'clear-token':
        console.log('Clear Access Token action triggered');
        break;
      case 'remove':
        console.log('Remove action triggered');
        break;
    }
    // Reset selection after action
    setSelectedAction('');
  };

  return (
    <div className="px-6 py-4 bg-white">
      <div className="flex items-start gap-4">
        {/* Logo */}
        <div className="bg-white flex items-center justify-center rounded-[12px] shrink-0 size-[92px] border border-[#dde6f1] shadow-[0px_12px_16px_0px_rgba(81,88,112,0.08),0px_4px_6px_0px_rgba(142,172,208,0.1),0px_2px_2px_0px_rgba(181,201,225,0.04)]">
          <img alt="Application Logo" className="object-cover size-[64px]" src={imgImage24} />
        </div>

        {/* Title and Actions */}
        <div className="flex-1 flex items-start justify-between pt-2">
          <div>
            <h2 className="font-['DM_Sans'] text-[#4b5565] text-[36px] leading-[44px]" style={{ fontWeight: 700 }}>
              [ClaritySecurityQA] Microsoft Entra ID
            </h2>
            <p className="font-['DM_Sans'] text-[#9aa4b2] text-[16px] leading-[24px] mt-1">
              Owner: Clarity Admin
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="bg-white px-[14px] py-[10px] rounded-[8px] border border-[#dde6f1] hover:bg-[#f8fafc] transition-colors">
              <p className="font-['DM_Sans'] text-[#4b5565] text-[14px]" style={{ fontWeight: 600 }}>Update Application</p>
            </button>
            <div className="min-w-[120px]">
              <DropdownButton
                value={selectedAction}
                onChange={handleActionSelect}
                options={[
                  { value: 'sync', label: 'Sync' },
                  { value: 'clear-token', label: 'Clear Access Token' },
                  { value: 'remove', label: 'Remove' }
                ]}
                placeholder="Actions"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HorizontalTabsSection({
  activeTab
}: HorizontalTabsSectionProps) {
  const tabs = ['Identities', 'Entitlements', 'Users', 'Underprovisioned Access', 'Sync Logs', 'Application Attributes'];

  return (
    <div className="px-6 pb-4 bg-white border-b border-border">
      <div className="bg-[color:var(--surface-button-nav)] rounded-[var(--radius)] border border-border p-1 flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`px-3 py-2 rounded-[var(--radius-sm)] transition-colors ${
              tab === activeTab
                ? 'bg-card shadow-[var(--elevation-sm)]'
                : ''
            }`}
          >
            <p
              className={`whitespace-nowrap ${
                tab === activeTab ? 'text-text-secondary' : 'text-text-tertiary'
              }`}
              style={{ 
                fontFamily: 'var(--font-dm-sans)', 
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-weight-semibold)'
              }}
            >
              {tab}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

interface HorizontalTabsSectionProps {
  activeTab: string;
}