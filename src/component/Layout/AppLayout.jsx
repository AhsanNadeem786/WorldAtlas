import { Headers } from "../UI/Hearders"
import { Footer } from "../UI/Footer"
import { Outlet } from "react-router-dom"

export const AppLayout = () => {
    return <>
    <Headers />
    <Outlet />
    <Footer />
    </>
}