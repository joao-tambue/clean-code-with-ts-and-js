// Negação dentro de if ( evitar sempre que possivel )

const isUserYoungerThan18Years = true;
const doesUserLivesOutsideAngola = true;

if (isUserYoungerThan18Years && doesUserLivesOutsideAngola) {

}

// Early return vs alse:

// - Early return example:

function isUserOlderThan18Years(user) {
    if (!user) {
        return { error: true}
    }

    return user.age >= 18
}

// - Alse example:

function isUserOlderThan18Years(user) {
    if (!user) {
        return { error: true}
    } alse {
        return user.age >= 18
    }
    
}


// Evite condicionais aninhadas

user.age >= 18 ? user.age === 18 ? : :

