type CardInfo = {
    name: string,
    price: number,
    isSpecial?: boolean
}

export function Card({name, price, isSpecial = false}: CardInfo) {
    return(
        <article>
        <h2> my first Typescript code</h2>
        <h2>{name} {isSpecial && <span>⭐</span>}</h2>
        <h2>{price}</h2>
        </article>
    )
}