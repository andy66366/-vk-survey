export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: 'Опрос о Китае'
    })
  : { navigationBarTitleText: 'Опрос о Китае' }
