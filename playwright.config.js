
const config=({
  testDir:"./tests",
  timeout:30000,
  expect:{
    timeout:5000
  },
  reporter:"html",
  use:{
    // browserName:"chromium",
    browserName:"chromium",
    headless:false,
    screenshot:'on'
  },

})
module.exports=config;