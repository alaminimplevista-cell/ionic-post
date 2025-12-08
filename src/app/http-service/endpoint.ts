import { environment } from "src/environments/environment";

const jsonPlaceholderBaseURL = environment.JSON_PLACEHOLDER_BASE_URL;
const serverURL = environment.SERVER_URL;
export const ApiEndpoint = {
    getPosts: `${serverURL}/posts`,
    // getPosts: `${jsonPlaceholderBaseURL}/posts`,
    todosUrl: `${jsonPlaceholderBaseURL}/todos`
}