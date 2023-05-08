// app.js
App({
  onLaunch() {
    wx.cloud.init({
        env: 'cloud1-3gfy37jl7b5b475d' // 云开发id
    })  
  },
  globalData: {
    userInfo: null
  }
})
