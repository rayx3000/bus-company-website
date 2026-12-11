import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusSide } from "@fortawesome/free-solid-svg-icons";
import './BusTypeCard.scss'

interface BusTypeCardProps{
    busType: string,
    busSeating: string,
    busPassengers: string,
    busDescription: string,
    busPrice: string
}

const BusTypeCard = ({busType, busSeating, busPassengers, busDescription, busPrice}:BusTypeCardProps) => {
  return (
    <div className="bus-type-card">
        <div className="bus-type-header">
            <div className='bus-type-title'>
                <h2>{busType}</h2>
                <p>{busSeating}</p>
                <h3>{busPassengers}</h3>
            </div>
            <FontAwesomeIcon className='bus-type-icon' icon={faBusSide} />
        </div>
        <div className="bus-type-desc">
            <p>{busDescription}</p>
        </div>
        <div className="bus-type-footer">
            <div>
                <p>Starting From</p>
                <h3>{busPrice}</h3>
            </div>
            <button className='view-fare-btn'>View Fares</button>
        </div>
    </div>
  )
}

export default BusTypeCard