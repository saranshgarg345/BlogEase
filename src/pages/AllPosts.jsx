import { Container,PostCard } from "../components";
import service from "../appwrite/service";
import { useEffect, useState } from "react";

function AllPosts() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        service.getPosts([])  // empty array = no filter
            .then((response) => {
                console.log("Response:", response);

                if (response && response.rows) {
                    setPosts(response.rows);
                } else {
                    setPosts([]);
                }
            })
            .catch((error) => {
                console.log("GetPosts Error:", error);
                setPosts([]);
            });
    }, []);

    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <div key={post.$id} className='p-2 w-1/4'>
                                <PostCard {...post} />
                            </div>
                        ))
                    ) : (
                        <p>No posts available</p>
                    )}
                </div>
            </Container>
        </div>
    );
}

export default AllPosts;