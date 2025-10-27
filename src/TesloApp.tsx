import { RouterProvider } from 'react-router'
import { AppRouter } from './app.route'

export const TesloApp = () => {
  return (
    <RouterProvider router={AppRouter}/>
  )
}
