import React from 'react'

class Search extends React.Component {
  constructor() {
    super()
    this.state = {
      search: '',
      filter: ''
    }
    this.searchRef = React.createRef()
    this.handlerKey = this.handlerKey.bind(this);
  }

  handlerChange = (event) => {
    this.setState(() => ({[event.target.name] : event.target.value}), () => {
      this.setState({filter : ''})
    })
  }

  handlerClick = () => {
    this.props.searchCards(this.state.search);
    this.searchRef.current.focus()
  }

  handlerKey = (event) => {
    if (event.key === 'Enter') {
      this.handlerClick();
    }
  }

  handlerChangeRadio = (event) => {
    this.setState(() => ({'filter' : event.target.value}), () => {
      this.props.filterCards(this.state.filter);
      this.setState({search : ''})
      this.searchRef.current.value = ''
    })
  }

  render() {
    return <div>
      <div className="search">
        <input 
        type="search" 
        name="search"
        placeholder="поиск по фильмам"
        value={this.state.value}
        ref={this.searchRef}
        onChange={this.handlerChange}
        onKeyDown={this.handlerKey}
        /><button className="btn-small brown darken-3" onClick={this.handlerClick}>Поиск</button>
    </div>
    <div className="filter">
        <label><input onChange={this.handlerChangeRadio} name="filter" type="radio" value="" checked = {this.state.filter === ''} /><span>All</span></label>
        <label><input onChange={this.handlerChangeRadio} name="filter" type="radio" value="movie" checked = {this.state.filter === 'movie'} /><span>Фильмы</span></label>
        <label><input onChange={this.handlerChangeRadio} name="filter" type="radio" value="tv-series" checked = {this.state.filter === 'tv-series'} /><span>Сериалы</span></label>
        <label><input onChange={this.handlerChangeRadio} name="filter" type="radio" value="anime" checked = {this.state.filter === 'anime'} /><span>Аниме</span></label>
      </div>
    </div>
  }
}

export {Search}

