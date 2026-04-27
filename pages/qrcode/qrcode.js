Page({
  data: {
    qrcodeUrl: './qr.png'
  },
  
  onLoad: function () {
    console.log('二维码页面加载');
  },
  
  onShow: function () {
    console.log('二维码页面显示');
  },
  
  previewQrcode: function () {
    // 点击预览二维码图片
    wx.previewImage({
      current: this.data.qrcodeUrl,
      urls: [this.data.qrcodeUrl],
      success: function (res) {
        console.log('二维码预览成功');
      },
    });
  }
});