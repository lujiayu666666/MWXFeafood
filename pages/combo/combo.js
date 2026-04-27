Page({
  data: {
    comboList: [
      {
        id: 7,
        name: "豪华海鲜礼盒",
        price: 398,
        image: "https://sns-img-hw.xhscdn.com/1000g0081seniqs8es0004a4ehhstoqfdp33gg7g?imageView2/2/w/1080/format/webp",
        description: "包含三文鱼、鲍鱼、大闸蟹等多种高端海鲜，适合送礼或家庭聚餐"
      },
      {
        id: 8,
        name: "精选海鲜套餐",
        price: 298,
        image: "https://aisearch.cdn.bcebos.com/pic_create/2026-01-27/10/fed7861d430c6e77.jpg",
        description: "包含基围虾、扇贝、生蚝等新鲜海鲜，性价比高"
      },
      {
        id: 9,
        name: "春节团圆套餐",
        price: 498,
        image: "https://img.yzcdn.cn/upload_files/2022/12/26/FjWCHsHfb1KptexDsh7QSatWB98Q.jpg?imageView2/2/w/750/h/0/q/75/format/jpg",
        description: "专为春节团圆饭设计，包含多种海鲜，寓意年年有余"
      },
      {
        id: 10,
        name: "海鲜全家福套餐",
        price: 598,
        image: "https://aisearch.cdn.bcebos.com/pic_create/2026-01-27/11/e817a6131d6e1eb8.jpg",
        description: "包含多种海鲜，应有尽有，适合大型家庭聚餐或商务宴请"
      }
    ]
  },
  
  onLoad: function () {
    console.log('套餐礼盒页面加载');
    
    // 显示分享菜单，支持分享到朋友圈、单人聊天和群聊
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },
  
  onShareAppMessage: function () {
    return {
      title: '海鲜套餐礼盒',
      path: '/pages/combo/combo',
      imageUrl: this.data.comboList[0].image
    };
  },
  
  onShareTimeline: function () {
    return {
      title: '海鲜套餐礼盒',
      path: '/pages/combo/combo',
      imageUrl: this.data.comboList[0].image
    };
  }
});
