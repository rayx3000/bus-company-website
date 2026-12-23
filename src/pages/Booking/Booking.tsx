import { faClock, faCreditCard, faHeadphones, faLocationDot, faShield } from '@fortawesome/free-solid-svg-icons';
import './Booking.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import WhyUseThisCard from '../../components/WhyUseThisCard/WhyUseThisCard';

const whyUseCardData = [{
  icon: faClock,
  name: "24/7 Ticket Search",
  description: "Find tickets anytime, anywhere"
},{
  icon: faShield,
  name: "Safe Travel",
  description: "Well-maintained buses"
},{
  icon: faCreditCard,
  name: "Secure Payment",
  description: "Multiple payment options"
},{
  icon: faHeadphones,
  name: "Best Service",
  description: "Friendly crew onboard"
}]

const Booking = () => {
  return (
    <div className='booking'>
      <div className='booking-header-section'>
        <h1>Booking Information and Travel</h1>
        <p>Find Rural Transit and its third party partners using trusted third party sites</p>
        <p>Fast, safe, and reliable transportation to your favorite destinations</p>
        <div className='booking-form'>
          <div className="booking-type">
            <label>
              <input
                type="radio"
                name="bookingType"
                value="round-trip"
                defaultChecked
              />
              <span>⇄ Round Trip</span>
            </label>

            <label>
              <input
                type="radio"
                name="bookingType"
                value="one-way"
              />
              <span>→ One Way</span>
            </label>
          </div>
          <div className='booking-form-box'>
            <form>
              <label>
                <span><FontAwesomeIcon icon={faLocationDot} /><span>From</span></span>
                <input type='text'/>
              </label>
              <label>
                <span><FontAwesomeIcon icon={faLocationDot} /><span>To</span></span>
                <input type='text'/>
              </label>
              <label>
                <span>Departure</span>
                <input type='date'/>
              </label>
              <label>
                <span>Return</span>
                <input type='date'/>
              </label>
              <label>
                <span>Passengers</span>
                <select>
                  <option value="1-person">1 Person</option>
                  <option value="2-people">2 People</option>
                  <option value="3-people">3 People</option>
                </select>
              </label>
              <button type='submit' className='find-ticket-btn'>Find Tickets</button>
            </form>
          </div>
        </div>
      </div>
      <div className='why-use-this-section'>
        <div className='why-use-this-header'>
          <h1>Why Use This Guide?</h1>
          <p>Clear, up-to-date travel infomation to guide and help you find the right ticket in your journey</p>
        </div>
        <div className='why-use-this-container'>
          {whyUseCardData.map((card) => (
            <WhyUseThisCard icon={card.icon} name={card.name} description={card.description}/>
          ))}
        </div>
      </div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  )
}

export default Booking