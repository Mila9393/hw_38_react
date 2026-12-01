function MovieCard() {
  const TITLE = 'Дюна: Частина друга'
  const GENRE = 'Фантастика'
  const RELEASE_YEAR = 2024
  const DURATION = 166
  const AGE_LIMIT = 12
  const PRICE = 180

  return (
    <article>
      <h2>{TITLE}</h2>
      <ul>
        <li>{GENRE}, {RELEASE_YEAR}</li>
        <li>Тривалість: {Math.floor(DURATION / 60)} год {DURATION % 60} хв</li>
        <li>{AGE_LIMIT}+</li>
        <li>Квиток: {PRICE} грн</li>
      </ul>
    </article>
  )
}

export default MovieCard
