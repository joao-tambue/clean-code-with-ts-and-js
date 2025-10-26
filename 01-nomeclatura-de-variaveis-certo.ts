// Nomeclatura de variaveis

const users = ['Tambue', 'David', 'Alfredo']

const usersStartingWithLetterD = users.filter(user => {
    return user.startsWith('D')
})

// Evite nomes genericos ( data, response, list, args, params )

function getUsers() {
    const data = getUsersFromDatabase()

    return data
}

function getUser() {
    const user = getUserFromDatabase()

    return user
}