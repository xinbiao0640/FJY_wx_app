const api = require('../services/api')
const { scanQrCode } = require('../utils/scan')

Component({
  data: {
    selected: 0,
    role: 'customer',
    items: [
      { path: '/pages/home/index', text: '首页', icon: '⌂' },
      { path: '/pages/activities/index', text: '发现', icon: '✧' },
      { path: '/pages/assets/index', text: '权益', icon: '▤' },
      { path: '/pages/profile/index', text: '我的', icon: '♙' }
    ]
  },
  methods: {
    switchTab(e) {
      wx.switchTab({ url: this.data.items[e.currentTarget.dataset.index].path })
    },
    scanEntry() {
      scanQrCode(false, parsed => {
        if (parsed.type === 'activity') {
          wx.navigateTo({ url: '/pages/activity/index?id=' + parsed.id })
          return
        }
        if (this.data.role !== 'merchant' || !api.read().merchant) {
          throw new Error('请商户从经营工作台进入扫码核销')
        }
        wx.navigateTo({ url: '/pages/redeem/index?code=' + encodeURIComponent(parsed.code) })
      })
    }
  }
})
