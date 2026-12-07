import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import movies from '../lab2_datas/movies';
import MovieCard from './MovieCard';

function MovieList() {
  return (
    <Container id="movies" className="my-5">
      <h2 className="text-center mb-4 fw-bold">Now Showing</h2>
      {/* xs={1} on mobile, md={3} on medium+ screens creates a 3x2 grid for 6 items */}
      <Row xs={1} md={3} className="g-4">
        {movies.map((movie) => (
          <Col key={movie.id}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MovieList;