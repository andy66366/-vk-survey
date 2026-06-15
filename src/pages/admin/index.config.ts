export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: 'Результаты опроса'
    })
  : { navigationBarTitleText: 'Результаты опроса' }
