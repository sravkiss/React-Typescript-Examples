
type NobelWinner = {
    name: string,
    field: string,
}

export type ListItemsProps = {
    winners: NobelWinner[]
}

export const ListItems = ({winners}: ListItemsProps) => {
    const winnerNames = winners.map((person: NobelWinner)=>
        <li>{person.name}</li>);
    return(
        <ul> {winnerNames}</ul>
    );
}