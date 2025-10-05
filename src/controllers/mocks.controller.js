import { generatePets, generateUsers } from "../utils/mocks.js";
import { petsService, usersService} from "../services/index.js";

const mockingpets = async (req, res) => {
    const result = generatePets(100);
    res.send({status:"success",payload:result})
}

const mockingusers = async (req, res) => {
    const result = generateUsers(50);
    res.send({status:"success",payload:result});
}

const generateData = async (req, res) => {
    const {pets,users} = req.body;
    const mockPets = generatePets(pets);
    const mockUsers = generateUsers(users);
    await petsService.create(mockPets);
    await usersService.create(mockUsers);
    res.send({status:"success"});
}

export default {
    mockingpets,
    mockingusers,
    generateData
}