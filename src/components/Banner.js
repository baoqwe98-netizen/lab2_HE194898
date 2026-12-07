import React from 'react';
import { Carousel } from 'react-bootstrap';
import banner1 from '../lab2_datas/banner1.jpg';
import banner2 from '../lab2_datas/banner2.jpg';
import banner3 from '../lab2_datas/banner3.jpg';

function Banner() {
  const slideStyle = {
    height: '450px',
    objectFit: 'cover',
  };

  return (
    <Carousel fade interval={3000}>
      <Carousel.Item>
        <img className="d-block w-100" src={banner1} alt="First slide" style={slideStyle} />
        <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
          <h3>Welcome to HaiPT Cinema</h3>
          <p>Experience blockbuster movies with ultimate sound and picture quality.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="d-block w-100" src={banner2} alt="Second slide" style={slideStyle} />
        <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
          <h3>Grab Your Popcorn & Tickets</h3>
          <p>Book your seats online in seconds and skip the queue.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="d-block w-100" src={banner3} alt="Third slide" style={slideStyle} />
        <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
          <h3>Now Showing Blockbusters</h3>
          <p>Check out the latest releases playing this week.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;