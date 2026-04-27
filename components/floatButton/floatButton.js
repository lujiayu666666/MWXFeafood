Component({
  properties: {
    // 组件属性
  },
  
  data: {
    right: 30,
    bottom: 20,
    isMoving: false,
    startX: 0,
    startY: 0,
    startRight: 0,
    startBottom: 0
  },
  
  methods: {
    touchStart: function(e) {
      this.setData({
        isMoving: false,
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        startRight: this.data.right,
        startBottom: this.data.bottom
      });
    },
    
    touchMove: function(e) {
      if (!this.data.isMoving) {
        // 判断是否为拖动操作
        const deltaX = Math.abs(e.touches[0].clientX - this.data.startX);
        const deltaY = Math.abs(e.touches[0].clientY - this.data.startY);
        if (deltaX > 5 || deltaY > 5) {
          this.setData({ isMoving: true });
        }
      }
      
      if (this.data.isMoving) {
        // 阻止事件默认行为，禁止页面滚动
        if (e.cancelable) {
          e.preventDefault();
        }
        
        const moveX = e.touches[0].clientX - this.data.startX;
        const moveY = e.touches[0].clientY - this.data.startY;
        
        // 限制在屏幕范围内
        const windowWidth = wx.getSystemInfoSync().windowWidth;
        const windowHeight = wx.getSystemInfoSync().windowHeight;
        const buttonWidth = 120 / 2; // rpx转px，简化处理
        
        // 计算新的right和bottom值
        let newRight = this.data.startRight - moveX;
        let newBottom = this.data.startBottom - moveY;
        
        // 限制在屏幕范围内
        newRight = Math.max(0, Math.min(windowWidth - buttonWidth, newRight));
        newBottom = Math.max(0, Math.min(windowHeight - buttonWidth, newBottom));
        
        this.setData({
          right: newRight,
          bottom: newBottom
        });
      }
    },
    
    touchEnd: function() {
      this.setData({ isMoving: false });
    },
    
    handleClick: function() {
      if (!this.data.isMoving) {
        // 点击跳转到二维码页面
        wx.navigateTo({
          url: '/pages/qrcode/qrcode'
        });
      }
    }
  }
});