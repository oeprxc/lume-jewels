import { Mail, XCircle } from "lucide-react";
import { useState } from "react";
import "./NewsletterModal.css";

const NewsletterModal = ({ onClose }) => {

    const [isSubscribed, setIsSubscribed] = useState(false)

    const handleClick = () => {
        if (isSubscribed) {
            setIsSubscribed(true)
        } else {
            setIsSubscribed(true)
        }
    }

    return (
        <div className="modalContainer" onClick={onClose}>
            <div className="modalCard" onClick={(event) => { event.stopPropagation() }}>
                <div className="modalIcon">
                    <Mail size={60} style={{ color: "#84784e" }} />
                    <XCircle id="xIcon" onClick={onClose} />
                </div>

                <div className="modalContent">
                    <div className="modalText">
                        <h3>Subscribe to our Newsletter</h3>
                        <p>Join our list to be first to see new collections, <br /> and special offers.</p>
                    </div>

                    <div className="modalBtn">
                        <button type="submit" onClick={handleClick}>{isSubscribed ? "Thanks for subscribing!" : "Subscribe"}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsletterModal;
