// Caso: 
// Rota para a criação do usario ( name, email, password)
// Controller (name, email, password)
// Repositoroio (name, email, password)

fucntion createUserController(data) {
    const { name, email, password } = data

    usersRepository.create({
        name,
        email,
        password,
    })
}