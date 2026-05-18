import type {PropsWithChildren, ReactNode} from "react"

interface Chai extends PropsWithChildren{
    title: string;
    footer?: ReactNode
}

function Chai({title, children, footer}: Chai) {
  return (
    <section>
        <h2>{title}</h2>
        <div>{children}</div>
        {footer && <footer>{footer}</footer>}
    </section>
  )
}

export default Chai