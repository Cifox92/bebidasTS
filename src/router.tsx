import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'

const IndexPage = lazy(() => import('./views/IndexPage'))
const FavoritesPage = lazy(() => import('./views/FavoritesPage'))
const GenerateAIPage = lazy(() => import('./views/GenerateAI'))

export default function AppRouter() {
    return (
        <BrowserRouter
            future={{
                v7_startTransition: true,
                v7_relativeSplatPath: true
            }}
        >
            <Routes>
                <Route element={<Layout />}>
                    <Route path='/' element={
                        <Suspense fallback={'Cargando...'}>
                            <IndexPage />
                        </Suspense>
                    } index />
                    <Route path='/favoritos' element={
                        <Suspense fallback={'Cargando...'}>
                            <FavoritesPage />
                        </Suspense>
                    } />
                    <Route path='/ai' element={
                        <Suspense fallback={'Cargando...'}>
                            <GenerateAIPage />
                        </Suspense>
                    } />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}