import DefaultTheme from 'vitepress/theme-without-fonts'
import Layout from './Layout.vue'
import GuideShot from './GuideShot.vue'
import GuideRoute from './GuideRoute.vue'
import './guide.css'

export default {
  extends: DefaultTheme, Layout,
  enhanceApp({ app }) {
    app.component('GuideShot', GuideShot)
    app.component('GuideRoute', GuideRoute)
  }
}
