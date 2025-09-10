import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from '../page/Home/App';
import About from '../page/About/about';
import Layout from '../page/Layout/layout'
const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { path: '', element: <Home /> },
            { path: 'about', element: <About /> },
        ]
    },
    // { path: '*', element: <NotFound /> }
]);

export default function AppRouter() {
    return <RouterProvider className="h-full" router={router} />;
}