import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type BlogPost } from "../types";
import blogData from "../data/blogData";

const RELATED_POSTS_COUNT = 9; 
const LATEST_NEWSLETTER_POSTS_COUNT = 3;
const RECENT_POSTS_COUNT = 4;

interface BlogState {
    allPosts: BlogPost[];
    recentPosts: BlogPost[];
    paginatedPosts: BlogPost[];
    currentPage: number;
    postsPerPage: number;
    totalPages: number;
    latestNewsletterPosts: BlogPost[];
    relatedPosts: BlogPost[]; 
}

const getPaginatedPosts = (
    posts: BlogPost[],
    page: number,
    perPage: number
) => {
    const start = (page - 1) * perPage;
    const end = start + perPage;
    return posts.slice(start, end);
};

const initialState: BlogState = {
    allPosts: blogData,
    recentPosts: blogData.slice(0, RECENT_POSTS_COUNT),
    currentPage: 1,
    postsPerPage: 6,
    paginatedPosts: [],
    totalPages: Math.ceil((blogData.length - RECENT_POSTS_COUNT) / 6),
    latestNewsletterPosts: [],
    relatedPosts: [], 
};

const blogSlice = createSlice({
    name: "blog",
    initialState: {
        ...initialState,
        paginatedPosts: getPaginatedPosts(
            blogData.slice(RECENT_POSTS_COUNT),
            initialState.currentPage,
            initialState.postsPerPage
        ),
    },
    reducers: {
        setPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
            state.paginatedPosts = getPaginatedPosts(
                state.allPosts.slice(RECENT_POSTS_COUNT),
                state.currentPage,
                state.postsPerPage
            );
        },
        setLatestNewsletterPosts: (state) => {
            state.latestNewsletterPosts = state.allPosts.slice(0, LATEST_NEWSLETTER_POSTS_COUNT);
        },
        
        setRelatedPosts: (state, action: PayloadAction<string>) => {
            const currentPostId = action.payload;
            state.relatedPosts = state.allPosts
                .filter((post) => post.id !== currentPostId)
                .sort(() => 0.5 - Math.random())
                .slice(0, RELATED_POSTS_COUNT);
        },
    },
});

export const { setPage, setLatestNewsletterPosts, setRelatedPosts } = blogSlice.actions;
export default blogSlice.reducer;


