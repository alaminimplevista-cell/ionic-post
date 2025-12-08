import { environment } from "src/environments/environment";

const jsonPlaceholderBaseURL = environment.JSON_PLACEHOLDER_BASE_URL;
export const ApiEndpoint = {
    getPosts: `${jsonPlaceholderBaseURL}/posts`,
    todosUrl: `${jsonPlaceholderBaseURL}/todos`
}