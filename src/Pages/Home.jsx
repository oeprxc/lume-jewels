import Hero from "../Components/Hero"
import FeaturedCard from "../Components/FeaturedCard"
import NewsletterModal from "../Components/NewsletterModal"
import "./Home.css"

const Home = () => {
    return (
        <>

            <div className="container">
                <div className="card">
                    <Hero />
                    <NewsletterModal/>
                    <FeaturedCard />
                </div>
            </div>
        </>
    )
}

export default Home