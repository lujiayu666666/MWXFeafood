Page({
  data: {
    goodsDetail: {
      id: 1,
      name: "新鲜三文鱼",
      price: 128,
      image: "https://qcloud.dpfile.com/pc/LfU5sCGJqZhVPR9x7XgGa6QQSxXmKwpCSFrLtNigdc7PvyXpkEg0G51WSRUgRXWr.jpg",
      description: "本产品为新鲜三文鱼，产地挪威，肉质鲜嫩，营养丰富。三文鱼富含优质蛋白质、不饱和脂肪酸和多种维生素，对人体健康非常有益。适合制作刺身、寿司、烤鱼等多种美食。我们保证每一条三文鱼都是当天新鲜到货，品质有保障。"
    },
    contactInfo: {
      phone: "13224173900",
      wechat: "candylvlv0101"
    }
  },
  
  onLoad: function (options) {
    const goodsId = options.id;
    this.loadGoodsDetail(goodsId);
    
    // 显示分享菜单，支持分享到朋友圈、单人聊天和群聊
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },
  
  loadGoodsDetail: function (id) {
    // 模拟根据 ID 获取商品详情
    const goodsList = [
      {
        id: 1,
        name: "新鲜三文鱼",
        price: 128,
        image: "https://qcloud.dpfile.com/pc/LfU5sCGJqZhVPR9x7XgGa6QQSxXmKwpCSFrLtNigdc7PvyXpkEg0G51WSRUgRXWr.jpg",
        description: "本产品为新鲜三文鱼，产地挪威，肉质鲜嫩，营养丰富。三文鱼富含优质蛋白质、不饱和脂肪酸和多种维生素，对人体健康非常有益。适合制作刺身、寿司、烤鱼等多种美食。我们保证每一条三文鱼都是当天新鲜到货，品质有保障。"
      },
      {
        id: 2,
        name: "活鲍鱼",
        price: 88,
        image: "https://img2.baidu.com/it/u=1010041527,1004154834&fm=253&app=138&f=JPEG?w=800&h=1067",
        description: "本产品为鲜活鲍鱼，产地大连，肉质饱满，口感Q弹。鲍鱼富含优质蛋白质、胶原蛋白和多种微量元素，具有很高的营养价值。适合清蒸、煲汤、红烧等多种烹饪方式。我们保证每只鲍鱼都是活鲜发货，确保新鲜度。"
      },
      {
        id: 3,
        name: "大闸蟹",
        price: 168,
        image: "https://qcloud.dpfile.com/pc/xUEjRk77Nged2QY5pHomuRcf0WWVIXoJhfb8njGML35_s19RoDoKq-qnEG-HKmy0.jpg",
        description: "本产品为阳澄湖大闸蟹，膏黄丰满，肉质鲜美。大闸蟹富含优质蛋白质、维生素和矿物质，是秋季进补的佳品。适合清蒸、香辣、椒盐等多种烹饪方式。我们保证每只大闸蟹都是正宗阳澄湖出品，品质上乘。"
      },
      {
        id: 4,
        name: "基围虾",
        price: 98,
        image: "https://img2.baidu.com/it/u=1932275727,2927707930&fm=253&app=138&f=JPEG?w=750&h=841",
        description: "本产品为新鲜基围虾，产地广东，肉质鲜嫩，味道鲜美。基围虾富含优质蛋白质、钙、磷等营养成分，对人体健康非常有益。适合白灼、椒盐、蒜蓉等多种烹饪方式。我们保证每一批基围虾都是当天新鲜到货，确保口感。"
      },
      {
        id: 5,
        name: "扇贝",
        price: 68,
        image: "https://t12.baidu.com/it/u=2605148331,283714915&fm=30&app=106&f=JPEG?w=640&h=960&s=D9B32FD50C70D6DE7E99E93E0300E011",
        description: "本产品为新鲜扇贝，产地山东，肉质饱满，味道鲜美。扇贝富含优质蛋白质、不饱和脂肪酸和多种维生素，具有很高的营养价值。适合蒜蓉粉丝蒸、烧烤、煲汤等多种烹饪方式。我们保证每只扇贝都是新鲜到货，品质有保障。"
      },
      {
        id: 6,
        name: "生蚝",
        price: 78,
        image: "https://qcloud.dpfile.com/pc/0iDQhX2I28ge6rABMp1tUf52C63EborDc5juLaRfq7i9ijqymj50mf1q0YCUXJ_W.jpg",
        description: "本产品为新鲜生蚝，产地湛江，肉质肥美，味道鲜甜。生蚝富含优质蛋白质、锌、硒等营养成分，具有很高的营养价值。适合生吃、蒜蓉烤、清蒸等多种烹饪方式。我们保证每只生蚝都是当天新鲜到货，确保新鲜度。"
      },
      {
        id: 7,
        name: "豪华海鲜礼盒",
        price: 398,
        image: "https://sns-img-hw.xhscdn.com/1000g0081seniqs8es0004a4ehhstoqfdp33gg7g?imageView2/2/w/1080/format/webp",
        description: "豪华海鲜礼盒，包含三文鱼、鲍鱼、大闸蟹等多种高端海鲜，适合送礼或家庭聚餐。所有海鲜均为当天新鲜到货，品质有保障。礼盒包装精美，是节日送礼的绝佳选择。"
      },
      {
        id: 8,
        name: "精选海鲜套餐",
        price: 298,
        image: "https://aisearch.cdn.bcebos.com/pic_create/2026-01-27/10/fed7861d430c6e77.jpg",
        description: "精选海鲜套餐，包含基围虾、扇贝、生蚝等新鲜海鲜，性价比高。所有海鲜均为当天新鲜到货，确保口感和新鲜度。适合家庭日常食用或小型聚餐。"
      },
      {
        id: 9,
        name: "春节团圆套餐",
        price: 498,
        image: "https://img.yzcdn.cn/upload_files/2022/12/26/FjWCHsHfb1KptexDsh7QSatWB98Q.jpg?imageView2/2/w/750/h/0/q/75/format/jpg",
        description: "春节团圆套餐，专为春节团圆饭设计，包含多种海鲜，寓意年年有余。套餐包含三文鱼、大闸蟹、鲍鱼等高档海鲜，包装喜庆，是春节家庭聚餐的理想选择。"
      },
      {
        id: 10,
        name: "海鲜全家福套餐",
        price: 598,
        image: "https://img.yzcdn.cn/upload_files/2022/12/26/FjWCHsHfb1KptexDsh7QSatWB98Q.jpg?imageView2/2/w/750/h/0/q/75/format/jpg",
        description: "海鲜全家福套餐，包含多种海鲜，应有尽有，适合大型家庭聚餐或商务宴请。所有海鲜均为当天新鲜到货，品质有保障。礼盒包装豪华，是高端场合的理想选择。"
      }
    ];
    
    const goods = goodsList.find(item => item.id == id);
    if (goods) {
      this.setData({
        goodsDetail: goods
      });
    } else {
      wx.showToast({
        title: '商品不存在',
        icon: 'none'
      });
    }
  },
  
  callPhone: function () {
    wx.makePhoneCall({
      phoneNumber: "13224173900",
      success: function () {
        console.log('拨打电话成功');
      },
      fail: function () {
        console.log('拨打电话失败');
      }
    });
  },
  
  onShareAppMessage: function () {
    return {
      title: this.data.goodsDetail.name,
      path: '/pages/detail/detail?id=' + this.data.goodsDetail.id,
      imageUrl: this.data.goodsDetail.image
    };
  },
  
  onShareTimeline: function () {
    return {
      title: this.data.goodsDetail.name,
      path: '/pages/detail/detail?id=' + this.data.goodsDetail.id,
      imageUrl: this.data.goodsDetail.image
    };
  },
  
  previewImage: function () {
    wx.previewImage({
      current: this.data.goodsDetail.image,
      urls: [this.data.goodsDetail.image],
      success: function (res) {
        console.log('图片预览成功');
      },
      fail: function (res) {
        console.log('图片预览失败', res);
      }
    });
  },

  copyPhone: function () {
    const phone = this.data.contactInfo.phone;
    wx.setClipboardData({
      data: phone,
      success: function (res) {
        wx.showToast({
          title: '复制成功',
          icon: 'success',
          duration: 1000
        });
      },
      fail: function (res) {
        wx.showToast({
          title: '复制失败',
          icon: 'none',
          duration: 1000
        });
      }
    });
  },

  copyWechat: function () {
    const wechat = this.data.contactInfo.wechat;
    wx.setClipboardData({
      data: wechat,
      success: function (res) {
        wx.showToast({
          title: '复制成功',
          icon: 'success',
          duration: 1000
        });
      },
      fail: function (res) {
        wx.showToast({
          title: '复制失败',
          icon: 'none',
          duration: 1000
        });
      }
    });
  },

  viewMore: function () {
    const pages = getCurrentPages();
    if (pages.length === 1) {
      // 页面栈长度为1，说明是直接进入的（可能通过分享、扫码等方式），返回首页
      wx.switchTab({
        url: '/pages/index/index'
      });
    } else {
      // 页面栈长度大于1，说明是从其他页面跳转过来的，返回上一页
      wx.navigateBack({
        delta: 1
      });
    }
  },

  navigateBack: function () {
    wx.navigateBack({
      delta: 1
    });
  }
});
