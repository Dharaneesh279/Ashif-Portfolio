import './footer.css';
import ContactReveal from '../contactReveal/contactReveal';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-cover">
                <img
                    className="footer-cover__img"
                    src="/img/Ashif-img-footer1.jpg"
                    alt="Ashif N"
                />
                <p className="footerDes">Let's Create<br/>Something<br/>Impactful<br/>Together</p>
                <p className="footerContact">ashifn019@gmail.com<br/>cutsbyashif<br/>7845086496</p>
            </div>

            <ContactReveal />
        </footer>
    )
}

export default Footer