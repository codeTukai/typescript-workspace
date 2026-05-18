// import { useState } from 'react'

import './App.css'
import { Card } from './component/Card.tsx';
import { CardList } from './component/CardList.tsx';
import { Counter } from './component/Counter.tsx';

import type { CardListType } from './types.ts';

const book: CardListType[] = [
  {id:1,name:"Os", price: 800},
  {id:2,name:"SE", price: 900},
  {id:3,name:"NETWORKING", price: 1200},
]

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
   <div>
    <Card name="Headphones" price={89900} />
    <Card name="Watches" price={800} />
   </div>
   <div>
    <Counter />
   </div>
   <div>
    <CardList  items={book}

    />
   </div>
    </>
  )
}

export default App
