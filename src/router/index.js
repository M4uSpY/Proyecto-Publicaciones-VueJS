import { createRouter, createWebHistory } from "vue-router";
import Inicio from "./../views/Inicio.vue";
import Blog from "./../views/Blog.vue";
import Login from "./../views/Login.vue";


const routes = [
    { path: '/', component: Inicio},
    { path: '/blog', component: Blog},
    { path: '/login', component: Login},
];


export const router = createRouter({
    history: createWebHistory(),
    routes: routes
});