import React, { useEffect, useState } from 'react';

const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=150';  // Cambiado a 50

const Characters = () => {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(API_URL)
            .then(res => res.json())
            .then(async data => {
                // Obtener detalles de cada Pokémon para la imagen
                const pokemons = await Promise.all(
                    data.results.map(async (pokemon) => {
                        const res = await fetch(pokemon.url);
                        const details = await res.json();
                        return {
                            name: pokemon.name,
                            image: details.sprites.front_default,
                            id: details.id
                        };
                    })
                );
                setCharacters(pokemons);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{height: '50vh'}}>
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    return (
        <div className="container-fluid p-4" style={{paddingTop: '80px'}}>
            <h1 className="text-center mb-4">Pokémon Characters</h1>
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Image</th>
                            <th scope="col">Name</th>
                            <th scope="col">ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {characters.map((char, index) => (
                            <tr key={char.id}>
                                <th scope="row">{index + 1}</th>
                                <td>
                                    <img 
                                        src={char.image} 
                                        alt={char.name} 
                                        width={60} 
                                        height={60}
                                        className="rounded"
                                    />
                                </td>
                                <td className="text-capitalize fw-bold">{char.name}</td>
                                <td>#{char.id.toString().padStart(3, '0')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Characters;