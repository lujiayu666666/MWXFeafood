Page({
  data: {
    bannerList: [
      "https://qcloud.dpfile.com/pc/snGXnIwSRAhmHA3-0ivmUygAZDxRJIWfZWIGyJ5NkKisfWWKjeR04hCwf35kAbTw.jpg",
      "https://qcloud.dpfile.com/pc/58UmOS40ns1Y9MzUFTlG5BH7c7Lsg8rAKpnlYQZRwEuztIovP0BrKDTdf2ycVz5i.jpg",
      "https://pic.ibaotu.com/00/78/11/86F888piC5UI.jpg-0.jpg!ww7006"
    ],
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
    ],
    goodsList: [
      {
        id: 1,
        name: "新鲜三文鱼",
        price: 128,
        image: "https://qcloud.dpfile.com/pc/LfU5sCGJqZhVPR9x7XgGa6QQSxXmKwpCSFrLtNigdc7PvyXpkEg0G51WSRUgRXWr.jpg",
        description: "挪威进口，肉质鲜嫩，富含Omega-3"
      },
      {
        id: 2,
        name: "活鲍鱼",
        price: 88,
        image: "https://img2.baidu.com/it/u=1010041527,1004154834&fm=253&app=138&f=JPEG?w=800&h=1067",
        description: "大连鲜活鲍鱼，肉质饱满，营养丰富"
      },
      {
        id: 3,
        name: "大闸蟹",
        price: 168,
        image: "https://qcloud.dpfile.com/pc/xUEjRk77Nged2QY5pHomuRcf0WWVIXoJhfb8njGML35_s19RoDoKq-qnEG-HKmy0.jpg",
        description: "阳澄湖大闸蟹，膏黄丰满，味道鲜美"
      },
      {
        id: 4,
        name: "基围虾",
        price: 98,
        image: "https://img2.baidu.com/it/u=1932275727,2927707930&fm=253&app=138&f=JPEG?w=750&h=841",
        description: "新鲜基围虾，肉质紧实，味道鲜甜"
      },
      {
        id: 5,
        name: "扇贝",
        price: 68,
        image: "https://t12.baidu.com/it/u=2605148331,283714915&fm=30&app=106&f=JPEG?w=640&h=960&s=D9B32FD50C70D6DE7E99E93E0300E011",
        description: "新鲜扇贝，肉质饱满，口感鲜美"
      },
      {
        id: 6,
        name: "生蚝",
        price: 78,
        image: "https://qcloud.dpfile.com/pc/0iDQhX2I28ge6rABMp1tUf52C63EborDc5juLaRfq7i9ijqymj50mf1q0YCUXJ_W.jpg",
        description: "湛江生蚝，肉质肥美，味道鲜甜"
      }
    ]
  },
  
  onLoad: function () {
    console.log('首页加载');
    
    // 显示分享菜单，支持分享到朋友圈、单人聊天和群聊
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },
  
  onShow: function () {
    console.log('首页显示');
  },
  
  previewBanner: function (e) {
    const index = e.currentTarget.dataset.index;
    wx.previewImage({
      current: this.data.bannerList[index],
      urls: this.data.bannerList,
      success: function (res) {
        console.log('轮播图预览成功');
      },
      fail: function (res) {
        console.log('轮播图预览失败', res);
      }
    });
  },
  
  onShareAppMessage: function () {
    return {
      title: '海鲜商城',
      path: '/pages/index/index',
      imageUrl: this.data.bannerList[0]
    };
  },
  
  onShareTimeline: function () {
    return {
      title: '海鲜商城',
      path: '/pages/index/index',
      imageUrl: this.data.bannerList[0]
    };
  }
});
