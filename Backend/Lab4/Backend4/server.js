import express from "express";
import {buildSchema} from "graphql";
import {createHandler} from "graphql-http/lib/use/express";

const app = express();

const users = [
    {id : "1", name : "Arav" , role : "Developer"},
    {id : "2", name : "Arav" , role : "Developer"},
]

const schema  = buildSchema(`
    type User{
        id : ID!
        name:String!
        role: String!
    }
    type Query {
    users: [User]
    user(id: ID!): User
    }

    type Mutation {
        addUser(name: String!, role: String!): User
    }
`);

const rootValue = {
    users: ()=>users,
    user : ({id})=>users.find((u)=>u.id===id),
    addUser: ({ name, role }) => {
        const newUser = {
            id: String(users.length + 1),name , role
            
        };
        users.push(newUser);
        return newUser;
    },
};

app.all("/graphql", createHandler({schema , rootValue}));


app.listen(4500, () => {
    console.log("Server running on port 4500");
});