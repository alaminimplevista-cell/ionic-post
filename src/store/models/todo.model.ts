export interface TodoModel{
    id:number,
    userId:number,
    title?:string,
    completed?:boolean
}
export interface PostTodoModel{
    userId:number,
    title?:string,
    completed?:boolean
}

