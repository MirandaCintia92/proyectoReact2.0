import React from "react";

const ListaUsuarios = () => {

    const usuarios=['Sofia','Sabrina','Maria','Gaston'];

    return (
        <ul>
            {usuarios.map((usuario)=>(
                <li
                    key={usuario}
                >
                    {usuario}
                </li>
            ))}
        </ul>
    );
};


export default ListaUsuarios;