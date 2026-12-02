import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusSide, faArrowRightLong, faClock } from "@fortawesome/free-solid-svg-icons";
import './PopularRouteCard.scss'

interface PopularRouteCardProps{
  routeFrom: string,
  routeTo: string,
  routeSchedule: string,
  routePrice: string,
  routeDuration: string
}

const PopularRouteCard = ({routeFrom, routeTo, routeSchedule, routePrice, routeDuration}:PopularRouteCardProps) => {
  return (
    <div className='popular-route-card'>
      <div className='route-name-section'>
        <FontAwesomeIcon className="bus-route-icon" icon={faBusSide} />
        <div>
          <h3>{routeFrom}  <FontAwesomeIcon icon={faArrowRightLong} /> {routeTo}</h3>
        </div>
      </div>
      <div className='route-schedule-section'>
        <FontAwesomeIcon icon={faClock} />
        {routeSchedule}
      </div>
      <div className='route-price-duration-section'>
        <span id='price'>{routePrice}</span>
        <span id='duration'>{routeDuration}</span>
      </div>
    </div>
  )
}

export default PopularRouteCard