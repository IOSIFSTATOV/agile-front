import { cards } from '../../utils/Cards.js'

import HomeItem from './HomeItem'
import styles from './Home.module.css'

const Home = () => {
  return (
    <div className={styles.container}>
      {cards.map((card) => (
        <HomeItem key={card.title} {...card} />
      ))}
    </div>
  )
}

export default Home
