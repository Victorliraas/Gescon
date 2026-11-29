import {createBrowserRouter} from 'react-router'
import { LoginPage } from '@/Features/Login/Login.page'
import { VisaoGeral } from '@/Features/Visao-Geral/VisaoGeral'
import { Clientes } from '@/Features/Clientes/Clientes.page'
import { Funcionarios } from '@/Features/Funcionarios/Funcionarios'
import { Maquinario } from '@/Features/Maquinario/Maquinario'
import { Produtos } from '@/Features/Produtos/Produtos'
import { Administrativo } from '@/Features/Admin/Admin.page'
import { AppLayout } from '@/Shared/Layout/AppLayout'

export const routes = createBrowserRouter([
    
    {path: '/', element: <LoginPage/>},
    {element: <AppLayout/>, 
        children: [
            {path: 'visao-geral', element: <VisaoGeral/>},
            {path: 'clientes', element: <Clientes/>},
            {path: 'funcionarios', element: <Funcionarios/>},
            {path:'produtos', element: <Produtos/>},
            {path: 'administrativo', element: <Administrativo/>},
            {path: 'maquinario', element: <Maquinario/>}
        ]
    }

])