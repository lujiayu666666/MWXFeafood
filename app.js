// app.js
App({
  onLaunch: function () {
    // 小程序初始化时执行
    console.log('小程序启动');
  },
  
  onShow: function (options) {
    // 小程序显示时执行
    console.log('小程序显示', options);
  },
  
  onHide: function () {
    // 小程序隐藏时执行
    console.log('小程序隐藏');
  },
  
  onError: function (msg) {
    // 小程序发生错误时执行
    console.log('小程序错误', msg);
  },
  
  globalData: {
    userInfo: null
  }
});
