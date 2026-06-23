import AboutPage from "@/pages/AboutPage.vue";
import HomePage from "@/pages/HomePage.vue";
import ContactPage from "@/pages/ContactPage.vue";


export const routes = [
    {
        name:'home',
        path:'/',
        component:HomePage
    },
    {
        name:'about',
        path:'/about',
        component:AboutPage
    },
    {
        name:'contact',
        path:'/contact',
        component:ContactPage
    }
]
