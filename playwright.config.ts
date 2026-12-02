import {defineConfig} from '@playwright/test'
export default defineConfig({
  testDir:'./e2e',
  workers:1,
  use:{baseURL:'http://localhost:3117',viewport:{width:390,height:844},launchOptions:{executablePath:process.env.RUMBO_CHROMIUM||undefined,args:process.env.RUMBO_CHROMIUM?['--use-angle=swiftshader','--enable-unsafe-swiftshader']:undefined}},
  webServer:{command:'npx next start --hostname localhost --port 3117',url:'http://localhost:3117',reuseExistingServer:false}
})
