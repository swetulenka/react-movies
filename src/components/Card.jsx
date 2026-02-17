function Card(props) {
  const {id, title, year, poster, description, type} = props.card;
  return <div className="card" id={id}>
        <div className="card-image">
          {(poster) ? <img src={poster.url} alt={title} /> : ''}
        </div>
        <div className="card-content">
          <span className="card-title">{`${title} (${year} год) (${type})`}</span>
          <p>{description}</p>
        </div>
      </div>
}

export {Card}