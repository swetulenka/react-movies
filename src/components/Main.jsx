import React from 'react'
import {Card} from './Card'
import {Search} from './Search'
import {Preloader} from './Preloader'

class Main extends React.Component {
  state = {
    cards: [],
    loading: true
  }

  loadingCards = (url) => {
    this.setState({loading: true})
    fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': process.env.REACT_APP_X_API_KEY
      }
    })
    .then(res => res.json())
    .then(data => {
      const result = data.docs.map((card) => ({
        id: card.id,
        title: card.name,
        year: card.year,
        poster: card.poster,
        description: card.description,
        type: card.type,
      }))
      this.setState({cards: result, loading: false})
  })
    .catch(err => console.error(err));
  }

  searchCards = (query) => {
    this.loadingCards(`https://api.poiskkino.dev/v1.4/movie/search?page=1&limit=9&query=${query}`)
  }

  filterCards = (query) => {
    this.loadingCards(`https://api.poiskkino.dev/v1.5/movie?notNullFields=name&notNullFields=year&notNullFields=poster.url&limit=9${query ? `&type=${query}`: ''}`)
  }

  componentDidMount() {
    this.loadingCards('https://api.poiskkino.dev/v1.5/movie?notNullFields=name&notNullFields=year&notNullFields=poster.url&type=movie&networks.items.name=HBO&year=2020-2026&limit=9')
  }

  render() {
    return <div className="main container">
        <Search searchCards={this.searchCards} filterCards={this.filterCards}/>
        <div className="section">
            {this.state.loading ? <Preloader /> : 
            this.state.cards.map((card) => <Card key={card.id} card={card} />)}
        </div>
      </div>
  }
}

export {Main}