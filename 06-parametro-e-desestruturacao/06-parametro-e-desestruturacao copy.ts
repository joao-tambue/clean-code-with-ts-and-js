// Caso: 
// Rota para a criação do usario ( name, email, password)
// Controller (name, email, password)
// Repositoroio (name, email, password)

// ex: http://localhost:3000/users/3

createUserRoute({
    body: { name, email, password }, 
    params: { id:1 }
})

createUserRoute({
    params: {id:1}
})

// Nota: Sempre que possivel procura receber params de objetos e devolva em formato de objetos