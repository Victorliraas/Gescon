import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import {RouterProvider} from 'react-router'
import {routes} from '@/App/router/routes.tsx'
import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={routes}/>
    </ThemeProvider>
  </StrictMode>
)
