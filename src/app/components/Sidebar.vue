<script setup lang="ts">
import svgPaths from '../../imports/svg-o00vin2vtk'

type NavIconType = 'grid' | 'puzzle' | 'clock' | 'layers' | 'apps' | 'users' | 'chart' | 'book' | 'file' | 'info'

interface MenuItemProps {
  icon: NavIconType
  isActive?: boolean
}

const icons: Record<NavIconType, string> = {
  grid: svgPaths.p8d373e,
  puzzle: svgPaths.p37c226b0,
  clock: svgPaths.p18af9c00,
  layers: svgPaths.p12c4c500,
  apps: svgPaths.p34e2fa00,
  users: svgPaths.p34bbf200,
  chart: svgPaths.p3774d100,
  book: svgPaths.p2d9d0a00,
  file: svgPaths.p17926c00,
  info: svgPaths.p12b97b80,
}
</script>

<template>
  <div class="bg-[#111928] content-stretch flex flex-col items-start justify-between px-0 py-[40px] relative self-stretch shrink-0 w-[72px] z-[2]">
    <div class="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full">
      <!-- Logo Container -->
      <div class="h-[37px] relative shrink-0 w-full">
        <div class="flex flex-col items-center justify-center size-full">
          <div class="content-stretch flex flex-col gap-[4px] items-center justify-center pb-[8.5px] pl-0 pr-[1.25px] pt-0 relative size-full">
            <!-- Penta Arc -->
            <div class="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div class="[grid-area:1_/_1] flex h-[14.112px] items-center justify-center ml-[43.02%] mt-0 relative w-[16.064px]">
                <div class="flex-none h-[7.16px] rotate-[215.275deg] skew-x-[358.817deg] w-[14.465px]">
                  <div class="relative size-full">
                    <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4648 7.15979">
                      <path clip-rule="evenodd" :d="svgPaths.p11d2d780" fill="#FCAFC0" fill-rule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
              <div class="[grid-area:1_/_1] flex h-[14.142px] items-center justify-center ml-[4.04%] mt-[0.21%] relative w-[16.052px]">
                <div class="flex-none h-[7.16px] rotate-[144.491deg] skew-x-[1.187deg] w-[14.464px]">
                  <div class="relative size-full">
                    <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4639 7.15984">
                      <path clip-rule="evenodd" :d="svgPaths.p18553280" fill="#FFBF3F" fill-rule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
              <div class="[grid-area:1_/_1] flex h-[15.783px] items-center justify-center ml-[62.85%] mt-[35.62%] relative w-[11.333px]">
                <div class="flex-none h-[7.215px] rotate-[288.064deg] skew-x-[0.722deg] w-[14.339px]">
                  <div class="relative size-full">
                    <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3391 7.21468">
                      <path clip-rule="evenodd" :d="svgPaths.p7dea80" fill="#F67699" fill-rule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
              <div class="[grid-area:1_/_1] flex h-[15.783px] items-center justify-center ml-0 mt-[35.77%] relative w-[11.332px]">
                <div class="flex-none h-[7.215px] rotate-[71.941deg] skew-x-[359.278deg] w-[14.339px]">
                  <div class="relative size-full">
                    <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.339 7.21469">
                      <path clip-rule="evenodd" :d="svgPaths.p34103600" fill="#59CBE8" fill-rule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
              <div class="[grid-area:1_/_1] h-[7.087px] ml-[26.05%] mt-[75.12%] relative w-[14.583px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5833 7.08747">
                  <path clip-rule="evenodd" :d="svgPaths.pf2a9330" fill="#2497FF" fill-rule="evenodd" />
                </svg>
              </div>
            </div>
            <!-- Nav Control -->
            <div class="absolute left-[61px] size-[20px] top-[8.5px]">
              <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <circle cx="10" cy="10" fill="#202939" r="7" />
                <path :d="svgPaths.p1bff2380" fill="#CDD5DF" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Menu Items -->
      <div class="content-stretch flex flex-col items-start relative shrink-0 w-full">
        <div class="h-[80px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path :d="icons.grid" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        <div class="h-[80px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <div class="absolute inset-[17.09%_16.68%_17.4%_16.67%]">
                  <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9969 15.7238">
                    <path clip-rule="evenodd" :d="icons.puzzle" fill="white" fill-rule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="h-[80px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path :d="icons.clock" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-[#202939] h-[80px] relative shrink-0 w-full">
          <div aria-hidden="true" class="absolute border-[#53b1fd] border-[0px_0px_0px_4px] border-solid inset-0 pointer-events-none" />
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <div class="absolute inset-[16.67%]">
                  <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <path clip-rule="evenodd" :d="icons.layers" fill="white" fill-rule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="h-[80px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path :d="icons.apps" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        <div class="h-[80px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path :d="icons.users" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        <div class="h-[80px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path :d="icons.chart" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        <div class="h-[80px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path :d="icons.book" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        <div class="h-[80px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
              <div class="relative shrink-0 size-[24px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path :d="icons.file" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Bottom Info Icon -->
    <div class="h-[80px] relative shrink-0 w-full">
      <div class="flex flex-row items-center size-full">
        <div class="content-stretch flex gap-[20px] items-center px-[24px] py-[4px] relative size-full">
          <div class="relative shrink-0 size-[24px]">
            <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path :d="icons.info" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
