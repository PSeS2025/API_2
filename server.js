import express from 'express'

const app = express()

const users = []

app.post('/usuarios', (req, res) => {
    
    console.log(req)

    res.send('OK, aqui deu certo')

})

/*minha rota precisa de duas inforações
1) Tipo de rota/método HTTP (get, post, put, delete)
2) O caminho da rota, endereço (ex: /users, /products, etc)*/

app.get('/usuarios', (req, res) => {
    res.send('OK,deu bom')
})

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000! Acesse em http://localhost:3000/usuarios')
})

/* Criar um API de usuários
- Criar um API de usuários
 - Listar todos os usuários
- Editar um usuário
 - Deletar um usuário
*/

