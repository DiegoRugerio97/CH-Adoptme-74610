import {createHash} from './index.js'
import { faker } from '@faker-js/faker'

const GENERIC_PASS = "coder123"
const password = await createHash(GENERIC_PASS)

const createRandomPet = () =>{
    return{
        _id:faker.database.mongodbObjectId(),
        name: faker.animal.petName(),
        specie: faker.animal.dog(),
        birthDate: faker.date.birthdate({ mode: 'year', min: 2010, max: 2025 }),
        adopted: false,
        owner: null,
        image: faker.image.avatar()
    }
}

const createRandomUser = () =>{
    const firstName = faker.person.firstName()
    const lastName = faker.person.lastName()
    return{
        _id:faker.database.mongodbObjectId(),
        first_name: firstName,
        last_name: lastName,
        email: faker.internet.email({firstName, lastName}),
        password,
        role: faker.helpers.arrayElement(["user","admin"]),
        pets:[]
    }
}

export const generatePets = count => faker.helpers.multiple(createRandomPet,{count})
export const generateUsers = count => faker.helpers.multiple(createRandomUser,{count})