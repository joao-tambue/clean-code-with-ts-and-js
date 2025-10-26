// export function Button () {
//     const isButtonDisable = true

//     return (
//         <>
//             <button disabled={isButtonDisable}>
//                 <span></span>
//                 {isButtonDisable ? 'Carregando...' : 'Enviar'}
//             </button>
//         </>
//     )
// }

export function Button () {
    const isFormSending = true

    return (
        <>
            <button disabled={isFormSending}>
                {isFormSending ? 'Carregando...' : 'Enviar'}
            </button>
        </>
    )
}

// Nomear sempre as variaveis pela causa e nunca pelo efeito que ela ai ter