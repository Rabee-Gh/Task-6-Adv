import { type BlogPost } from "../types";
import BlogCard from "./BlogCard";

interface Props {
    posts: BlogPost[];
}

const RecentBlogList: React.FC<Props> = ({ posts }) => {
    if (posts.length < 4) return null;

    return (
        <div className="grid gap-8">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <BlogCard
                    post={posts[0]}
                    imageClassName="w-full h-56"
                    shadow={false}
                />

                <div className="flex flex-col gap-6">
                    {posts.slice(1, 3).map((post) => (
                        <BlogCard
                            key={post.id}
                            post={post}
                            orientation="horizontal"
                            imageClassName="rounded-2xl w-full h-50 md:w-80"
                            shadow={false}
                        />
                    ))}
                </div>
            </div>

            <BlogCard
                post={posts[3]}
                imageClassName="rounded-2xl lg:w-[50%] h-56"
                containerClassName="flex flex-col lg:flex-row"
                shadow={false}
            />
        </div>
    );
};

export default RecentBlogList;
