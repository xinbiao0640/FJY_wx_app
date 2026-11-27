const page = require('../../utils/page')('login')

page.data.loginMode = 'quick'
page.selectLoginMode = function (event) {
  this.setData({ loginMode: event.currentTarget.dataset.mode })
}

Page(page)
