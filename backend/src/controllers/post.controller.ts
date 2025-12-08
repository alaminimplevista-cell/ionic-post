
import type { Request, Response } from "express";
import { PostService } from "../services/post.service";
import { createPostBodyModal, updatedPostBodyModal } from "../models/post.model";

export class PostController {
    static createOne = async(req:Request,res:Response)=>{
        try {
            const postBody:createPostBodyModal = req.body
            
            const createdPost = await PostService.createPost(postBody)
            res.status(200).json(createdPost)
        } catch (error) {
            res.status(500).json({ message: "Failed to create the post because of ", error });
        }
        

    }
    static getAll = async (req: Request, res: Response) => {
        try {
            const posts = await PostService.getAllPosts();
            res.status(200).json(posts);
        } catch (error) {
            res.status(500).json({ message: "Failed to fetch all posts because of ", error });
        }
    }
    static getOneById = async(req:Request,res:Response)=>{
        const {id} = req.params;
        
        try {
            const post = await PostService.getPostById(id);
            res.status(200).json(post)
        } catch (error) {
            res.status(500).json({ message: `Failed to fetch the post with id ${id} because of `, error });
        }
    }
    static updatePost = async(req:Request,res:Response)=>{
        const {id} = req.params;
        
        try {
            const updatedBody:updatedPostBodyModal = req.body;
            const updatedPost = await PostService.updatePostById(id,updatedBody);
            res.status(200).json(updatedPost)
        } catch (error) {
            res.status(500).json({ message: `Failed to update the post with id ${id} because of `, error });
        }
    }

    static deleteById = async(req:Request,res:Response)=>{
        const {id} = req.params;
        try {

            const deletedPost = await PostService.deletePost(id)
            res.status(200).json(deletedPost)
        } catch (error) {
            res.status(500).json({ message: "Failed to delete the post because of ", error });
        }
        

    }

    
}