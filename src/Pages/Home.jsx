import Hero from "../Components/Hero"
import FeaturedCard from "../Components/FeaturedCard"
import NewsletterModal from "../Components/NewsletterModal"
import { useEffect, useState } from "react"
import "./Home.css"

const Home = () => {
    const [isOpen, setIsOpen] = useState(false)

    const closeModal = () => {
        setIsOpen(false)
        localStorage.setItem("newsletterClosed", "true")
    }

    let modalPopup;
    if (isOpen) {
        modalPopup = <NewsletterModal onClose={closeModal} />
    } else {
        modalPopup = null
    }

    useEffect(() => {
        const newsletterClosed = localStorage.getItem("newsletterClosed")
        if (newsletterClosed === "true") return;
        const timer = setTimeout(() => {
            setIsOpen(true)
        }, 3000)
        return () => clearTimeout(timer)
    }, [])
    localStorage.removeItem("newsletterClosed")

    return (
        <>

            <div className="container">
                <div className="card">
                    <Hero />
                    {modalPopup}
                    <FeaturedCard />
                </div>
            </div>
        </>
    )
}

export default Home