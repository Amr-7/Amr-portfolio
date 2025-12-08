import Card from 'react-bootstrap/Card'
import Collapse from 'react-bootstrap/Collapse';
import { useState } from 'react';
import './PortfolioCards.css'

function PortfolioCards({ image, title, description, link}) {
  //state to manage collapse animation
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  }

  return (
    //Portfolio Card Component
    <Card 
      className="portfolio-card mb-4"
      onClick={toggleExpand}
      style={{cursor: 'pointer'}}
    >
      <a href={link} target="_blank" rel="noopener noreferrer" className="portfolio-image-wrapper">
        <Card.Img 
          variant="top" 
          src={image} 
          className="portfolio-card-image"
        />
        <div className="play-button-overlay">
          <svg className="play-icon" viewBox="0 0 24 24" fill="white">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      </a>
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Collapse in={expanded}>
          <div id="example-collapse-text">
        <Card.Text><p>{description}</p></Card.Text>
          </div>
        </Collapse>
      </Card.Body>

    </Card>
  )
}
export default PortfolioCards