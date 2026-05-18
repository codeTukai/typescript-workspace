import type { CardListType } from "../types.ts"
import { Card } from "./Card"

interface CardListProp{
    items: CardListType[];
}

export function CardList({items}: CardListProp){
    return(
        <>
        <div>
            {items.map((value)=>(
                <Card 
                key={value.id}
                name={value.name}
                price={value.price}
                isSpecial={value.price > 1000}
                />
            ))}
        </div>
        </>
    )
}