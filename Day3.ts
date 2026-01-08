interface Employee {
    readonly id: number,
    name: string,
    email: string,
    department?: string,
}

let staffList: Employee [] = [
    {id: 123, name:"Brett", email:"brett@mail.com", department: "Engineering"},
    {id: 122, name:"rett", email:"rett@mail.com"}
]
