import Container from 'react-bootstrap/Container'
import yugiohcard from '../assets/yugioh.png'
import VicubeCard from '../assets/Website.png'
import PetCard from '../assets/Petcare.png'
// import yugiohcard from '../assets/yugioh.png'
import PortfolioCards from './PortfolioCards'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'


function Portfolios() {

  //portfolio items data
  const portfolioItems = [
    {
      id: 1,
      title: 'AR Yu-Gi-Oh Game',
      description: 'A Multiplayer Augmented Reality(AR) game inspired by the animated series and popular TCG Yu-Gi-Oh! .',
      image: yugiohcard,
      link: 'https://www.youtube.com/watch?v=P5nIQTYs0cY'
    },

    {
      id: 2,
      title: 'Vicube Publication Management System',
      description: ' full-stack publication management web system with secure login, email verification, CRUD operations, filtering, and chart visualization using HTML, CSS, JavaScript, PHP, SQL.',
      image: VicubeCard,
      link: 'https://www.youtube.com/watch?v=WUHv6kfKmWQ'
    },

    {
      id: 3,
      title: 'Mobile Pet Care App',
      description: 'a full-stack mobile application for enhancing user pet care experience by creating a one stop pet care solution. This was done by utilizing several web programming languages and frameworks (PHP, HTML, CSS, SQL, JavaScript, JSON, and AJAX) to create a cohesive application',
      image: PetCard,
      link: 'https://www.youtube.com/watch?v=amn12pE04vE'
    },

    {
      id: 4,
      title: 'Yu-Gi-Oh Card Search',
      description: 'A web application that allows users to search for Yu-Gi-Oh cards using the Yu-Gi-Oh API. Users can view card details, images, and add cards to their favorites list.',
      image: yugiohcard,
      link: 'https://www.youtube.com/watch?v=P5nIQTYs0cY'
    }
  ]
  return (
    <div className="portfolio-section">
      <Container className="py-0">
        <h2 className="mb-4 text-center text-light">My Portfolios</h2> 
        <Row className="justify-content-center g-4 ">
          {portfolioItems.map((item) => (
            <Col xs={12} md={6} lg={5} className="mx-2" key={item.id}>
              <PortfolioCards
                image={item.image}
                title={item.title}
                description={item.description}
                link={item.link}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  )
}
export default Portfolios