import { Link } from "react-router"
import "./Home.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightLong , faBusSide} from "@fortawesome/free-solid-svg-icons";
import { resourceCardData } from "../../data/resourceCardData.js";
import { popularRouteData } from "../../data/popularRouteData.js";
import { busTypeData } from "../../data/busTypeData.js";
import ResourceCard from "../../components/ResourceCard/ResourceCard";
import PopularRouteCard from "../../components/PopularRouteCard/PopularRouteCard.js";
import BusTypeCard from "../../components/BusTypeCard/BusTypeCard.js";


const Home = () => {
  return (
    <div className="home">
      <div className="home-header">
        <h1>Travel Across The Island Of Mindanao With Rural Transit</h1>
        <p>You can see direct bus route schedules in buses, find terminals, and your fares
          across your journey in Mindanao.
        </p>
        <div className="home-header-links">
          <Link className="link" to="/schedules">
            <button className="schedule-btn">
              <span>View Schedules</span>
              <FontAwesomeIcon icon={faArrowRightLong} />
            </button>
          </Link>
          <Link className="link" to="/online-booking">
            <button className="online-book-btn">Book Online</button>
          </Link>
        </div>
      </div>
      <div className="why-book-section">
        <div className="why-book-header">
          <h1>Everything You Need to Know</h1>
          <p>Your complete resource for Rural Transit</p>
        </div>
        <div className="resource-grid">
          {resourceCardData.map((card) => (
            <ResourceCard
              icon={card.icon}
              name={card.name}
              description={card.description}
            />
          ))}
        </div>
      </div>
      <div className="popular-routes-section">
        <div className="popular-routes-header">
          <div className="popular-routes-header-left">
            <FontAwesomeIcon className="bus-icon" icon={faBusSide} />
            <div className="popular-routes-caption">
              <h1>Popular Routes</h1>
              <p>Explore the most traveled routes from Rural Transit and its affilated</p>
            </div>
          </div>
          <div className="popular-routes-header-right">
            <button className="view-all-routes-btn">
              <span>View All Routes</span>
              <FontAwesomeIcon icon={faArrowRightLong} />
            </button>
          </div>
        </div>
        <div className="popular-routes-grid">
          {popularRouteData.map((card) => (
            <PopularRouteCard 
                routeFrom={card.routeFrom} 
                routeTo={card.routeTo} 
                routeSchedule={card.schedule} 
                routeDuration={card.durationRange} 
                routePrice={card.priceRange} />
          ))}
          </div>
      </div>
      <div className="types-of-bus-section">
        <div className="types-of-bus-header">
          <h1>Choose Your Comfort Level</h1>
          <p>From budget friendly to air conditoned bus, including third party ones, we have 
            options for every traveler</p>
        </div>
        <div className="types-of-bus">
          {busTypeData.map((card) => (
            <BusTypeCard 
                busType={card.busType} 
                busSeating={card.busSeating}
                busPassengers={card.busPassengers} 
                busDescription={card.busDescription} 
                busPrice={card.busPrice}
              />
          ))}
        </div>
      </div>
      <div className="start-journey-section">
        <div className="journey-bus-icon">
          <FontAwesomeIcon icon={faBusSide} />
        </div>
        <div className="start-journey-message">
          <h1>Ready to Start Your Journey?</h1>
          <p>Ready to travel? Find Ceres Liner tickets through trusted third-party booking sites like BookTickets.ph. This guide does not sell tickets.</p>
        </div>
        <div className="start-journey-btns">
          <button className="find-tickets-btn">
            <span>Find Tickets</span>
            <FontAwesomeIcon icon={faArrowRightLong} />
          </button>
          <button className="check-sched-btn">
            Check Schedules
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home