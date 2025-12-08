export interface createPostBodyModal{
    userId:number,
    title?:string,
    body?:string
}
export interface postModal{
    id:number,
    userId:number,
    title?:string,
    body?:string
}
export interface updatedPostBodyModal{
    title?:string,
    body?:string
}