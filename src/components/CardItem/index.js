import './index.css'

const Card = props => {
  const {details} = props
  const {title, description, className, imgUrl} = details

  return (
    <li className={`${className} card-bg`}>
      <h1 className="card-head">{title}</h1>
      <p className="card-para">{description}</p>
      <div className="imag-cont">
        <img src={imgUrl} alt={title} className="imag" />
      </div>
    </li>
  )
}

export default Card
