import { Student, sequelize } from "./DB";

async function getOne() {
    try {
        const findStudent = await Student.findOne({})
        return findStudent
    } catch (error) {
        console.log(error);
        throw error
    }
}
async function getAll() {
    try {
        const findStudents = await Student.findAll({})
        return findStudents
    } catch (error) {
        console.log(error);
        throw error
    }
}
export type IStudent = {
    fullname: string,
    email?: string,
    phone: string
}

async function makeMulti(obj: IStudent) {
    try {
        const craeteMultiStudents = await Student.bulkCreate([{
            fullname:obj.fullname,
            email:obj.email,
            phone:obj.phone
        }])
        return craeteMultiStudents
    } catch (error) {
        console.log(error);
        throw error
    }
}
async function getAll() {
    try {
        const findStudents = await Student.findAll({})
        return findStudents
    } catch (error) {
        console.log(error);
        throw error
    }
}
async function getAll() {
    try {
        const findStudents = await Student.findAll({})
        return findStudents
    } catch (error) {
        console.log(error);
        throw error
    }
}
async function getAll() {
    try {
        const findStudents = await Student.findAll({})
        return findStudents
    } catch (error) {
        console.log(error);
        throw error
    }
}