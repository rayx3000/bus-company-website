import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import './WhyUseThisCard.scss'

interface WhyUseThisCardProps{
    icon: IconProp,
    name: string,
    description: string
}

const WhyUseThisCard = ({icon, name, description}:WhyUseThisCardProps) => {
  return (
    <div className='why-card'>
        <FontAwesomeIcon className='why-card-icon' icon={icon}/>
        <h3>{name}</h3>
        <p>{description}</p>
    </div>
  )
}

export default WhyUseThisCard