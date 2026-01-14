import { NgModule } from "@angular/core";
import { HomeDashboardComponent } from "./components/home-dashboard/home-dashboard.component";
import { UsersDashboardComponent } from "./components/users-dashboard/users-dashboard.component";
import { ProductsDashboardComponent } from "./components/products-dashboard/products-dashboard.component";
import { RouterModule,Routes } from "@angular/router";
import { PostComponent } from "./components/post/post.component";

//path 3 >>products users and home
const routes:Routes=[
    {
     path:'',
     component:HomeDashboardComponent
    },
    {
     path:'home',
     component:HomeDashboardComponent
    },
    {
        path: 'users',
        component:UsersDashboardComponent
    },
   {
     path : 'products',
     component:ProductsDashboardComponent
   },
   {
    path: 'posts',
    component:PostComponent
   }
]
@NgModule({
  imports:[RouterModule.forRoot(routes)]
})
export class AppRoutingModule{
    
}