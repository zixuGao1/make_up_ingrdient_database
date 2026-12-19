import { cloudEnvironment } from './data/config'

App<IAppOption>({
  globalData: {},
  onLaunch() {
    if (cloudEnvironment) wx.cloud.init({ env: cloudEnvironment, traceUser: false })
  },
})
