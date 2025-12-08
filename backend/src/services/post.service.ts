import firebaseDB from '../config/firebaseConfig';
import { createPostBodyModal, postModal, updatedPostBodyModal } from '../models/post.model';


const Post_Ref = firebaseDB.ref("post");

export class PostService {

    static createPost = async (postBody: createPostBodyModal) => {
        const newPostRef = Post_Ref.push()
        const snapshot = await Post_Ref.once("value")
        const data = snapshot.val();
        const maxId = data 
            ? Math.max(...Object.values(data).map((p:any) => p.id || 0))
            : 0;
        
        await newPostRef.set({
            id: maxId+1,
            ...postBody
        })
        return {
            id: maxId+1,
            ...postBody
        }
    }
    static getAllPosts = async () => {
        try {

            const snapshot = await Post_Ref.once("value");
            return snapshot.val();
        } catch (error) {
            throw error;
        }
    }

    static getPostById = async (postId: string) => {

        try {
            const snapshot = await Post_Ref.orderByChild('id').equalTo(parseInt(postId)).once("value")
            return snapshot.val()
        } catch (error) {
            throw error
        }
    }

    static updatePostById = async (postId: string, updateValue: updatedPostBodyModal) => {
        try {
            const snapshot = await Post_Ref.orderByChild('id').equalTo(parseInt(postId)).once('value');
            const data = snapshot.val()
            if (!data) {
                throw new Error("Post Not Found")
            }
            
            const firebaseKey = Object.keys(data)[0]
            await Post_Ref.child(firebaseKey).update(updateValue)
            const updatedSnapshot = await Post_Ref.orderByChild('id').equalTo(parseInt(postId)).once('value')
            return updatedSnapshot.val();
        }
        catch (error) {
            throw error;
        }
    }

    static deletePost = async (postId: string) => {
        try {
            const snapshot = await Post_Ref.orderByChild('id').equalTo(parseInt(postId)).once('value');
            const data = snapshot.val()
            if (!data) {
                throw new Error("Post Not Found")
            }
            
            const firebaseKey = Object.keys(data)[0]
            await Post_Ref.child(firebaseKey).remove()
            return data;
        } catch (error) {
            throw error
        }
    }

}