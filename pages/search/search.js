Page({
  data: {
    keyword: '',
    showHistory: true,
    showResult: false,
    historyList: ['三文鱼', '鲍鱼', '大闸蟹'],
    searchResult: [],
    goodsList: [
      {
        id: 1,
        name: "新鲜三文鱼",
        price: 128,
        image: "https://images.unsplash.com/photo-1579051463531-c9f1497a3090?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: 2,
        name: "活鲍鱼",
        price: 88,
        image: "https://images.unsplash.com/photo-1604357206878-2a2b18f4946e?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: 3,
        name: "大闸蟹",
        price: 168,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315316f?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: 4,
        name: "基围虾",
        price: 98,
        image: "https://images.unsplash.com/photo-1563245372-f0c83a2d4845?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: 5,
        name: "扇贝",
        price: 68,
        image: "https://images.unsplash.com/photo-1563245372-f0c83a2d4845?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: 6,
        name: "生蚝",
        price: 78,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=400&auto=format&fit=crop"
      }
    ]
  },
  
  onLoad: function () {
    // 加载搜索历史
    this.loadHistory();
  },
  
  loadHistory: function () {
    // 模拟从本地存储加载搜索历史
    const history = ['三文鱼', '鲍鱼', '大闸蟹'];
    this.setData({
      historyList: history
    });
  },
  
  onInput: function (e) {
    this.setData({
      keyword: e.detail.value
    });
  },
  
  search: function () {
    const keyword = this.data.keyword.trim();
    if (!keyword) {
      wx.showToast({
        title: '请输入搜索关键词',
        icon: 'none'
      });
      return;
    }
    
    // 添加到搜索历史
    this.addToHistory(keyword);
    
    // 执行搜索
    const result = this.data.goodsList.filter(item => 
      item.name.includes(keyword)
    );
    
    this.setData({
      searchResult: result,
      showHistory: false,
      showResult: true
    });
  },
  
  addToHistory: function (keyword) {
    let history = this.data.historyList;
    // 移除重复项
    history = history.filter(item => item !== keyword);
    // 添加到开头
    history.unshift(keyword);
    // 限制历史记录数量
    if (history.length > 10) {
      history = history.slice(0, 10);
    }
    this.setData({
      historyList: history
    });
  },
  
  selectHistory: function (e) {
    const keyword = e.currentTarget.dataset.name;
    this.setData({
      keyword: keyword
    });
    this.search();
  },
  
  clearHistory: function () {
    this.setData({
      historyList: []
    });
  }
});
