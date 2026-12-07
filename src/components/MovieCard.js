import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import defaultPoster from '../lab2_datas/movies.png';

function MovieCard({ movie }) {
  const isSoldOut = movie.availableTickets === 0;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={movie.image || defaultPoster}
        alt={movie.name}
        style={{ height: '250px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="mb-0">{movie.name}</Card.Title>
          <Badge bg={isSoldOut ? 'danger' : 'success'}>
            {isSoldOut ? 'Sold Out' : `${movie.availableTickets} left`}
          </Badge>
        </div>
        <Card.Text className="text-muted small mb-2">
          <div><strong>Genre:</strong> {movie.genre}</div>
          <div><strong>Duration:</strong> {movie.duration} mins</div>
          <div><strong>Release:</strong> {movie.releaseDate}</div>
          <div><strong>Price:</strong> {movie.price.toLocaleString('vi-VN')} VND</div>
        </Card.Text>
        <Button
          variant={isSoldOut ? 'secondary' : 'primary'}
          disabled={isSoldOut}
          className="mt-auto w-100"
        >
          {isSoldOut ? 'Sold Out' : 'Book Ticket'}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;