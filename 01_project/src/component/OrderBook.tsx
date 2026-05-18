import React, { useState } from "react"

interface OrderFormProps{
    onSubmit(order:{name:string; books: number}): void
}
export function OrderBook({onSubmit}: OrderFormProps) {
    const [name, setName]= useState<string>("comedy");
    const [books, setBooks]= useState<number>(1);

    const handleSubmit = (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        onSubmit({name,books})
    }

  return (
    <form onSubmit={handleSubmit}>
        <label>Books Name</label>
        <input 
        value={name}
        onChange={(e:React.ChangeEvent<HTMLInputElement>)=> setName(e.target.value)}
        />
        <label>Books Price</label>
        <input 
        value={books}
        type="number"
        onChange={(e:React.ChangeEvent<HTMLInputElement>)=> setBooks(Number(e.target.value) || 0)}
        />
        <button type="submit">Submit</button>
    </form>
  )
}
