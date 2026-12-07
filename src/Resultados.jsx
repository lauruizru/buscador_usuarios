

export default function Resultados(props) {

    return (
        <>
            <ul>
                {props.resultado.map((user) => (
                    <li key={user.id}>
                        <p>Nombre: {user.firstName} {user.lastName}</p>
                        <p>Email: {user.email}</p>
                        <img src={user.image} alt={user.firstName} />
                    </li>
                ))}
            </ul>
        </>
    );

}