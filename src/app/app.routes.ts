import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CartPage } from './pages/cart-page/cart-page';
import { Orders} from './pages/orders/orders';
import { Admin} from './pages/admin/admin';


export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'cart', component: CartPage },
    {path: 'orders', component: Orders},
    {path: 'admin', component: Admin}
];
