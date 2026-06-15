export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/admin/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'Опрос о Китае',
    navigationBarTextStyle: 'black'
  },
  h5: {
    router: {
      mode: 'browser'
    }
  }
})
