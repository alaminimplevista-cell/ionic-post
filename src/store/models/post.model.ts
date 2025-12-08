export  interface PostModel{
    id:number,
    userId:number,
    title?:string,
    body?:string
}
export  interface CreatePostBodyModel{
    
    userId:number,
    title?:string,
    body?:string
}
export  interface UpdatePostBodyModel{
    
    title?:string,
    body?:string
}
