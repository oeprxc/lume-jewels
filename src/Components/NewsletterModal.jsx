import { Mail, XCircle } from "lucide-react";
import "./NewsletterModal.css";

const NewsletterModal = () => {
  return (
    <div className="modalContainer">
      <div className="modalCard">
        <div className="modalIcon">
          <Mail size={60} style={{color: "#84784e"}}/>
          <XCircle id="xIcon"/>
        </div>

        <div className="modalContent">
          <div className="modalText">
            <h3>Subscribe to our Newsletter</h3>
            <p>Join our list to be first to see new collections, <br /> and special offers.</p>
          </div>

          <div className="modalBtn">
            <button type="submit">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterModal;
