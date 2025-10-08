import React from "react";
import { FcLike,FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify"; 

const Card = (props) => {
    let course = props.course;
    let likedCourses = props.likedCourses;
    let setLikedCourses = props.setLikedCourses;

    function clickHandler() {
        // logic to like the course
        if (likedCourses.includes(course.id)) {
            // already liked, so unlike it
            setLikedCourses((prev) => prev.filter((cid) => cid !== course.id));
            toast.warning("like removed");
        }
        else {
            // phele se like nhi hai, abhi like karna hai
            if (likedCourses.length === 0) {
                setLikedCourses([course.id]);
            }
            else {
                // already some courses are liked
                // non-empty pehele se
                setLikedCourses((prev) => [...prev, course.id]);
            }
            toast.success("liked successfully");
        }
    }
    return (
        <div className="w-[300px] bg-gray-800 bg-opacity-80 rounded-md overflow-hidden">
            <div className="relative">
                <img src={course.image.url} />

                <div className="w-[40px] h-[40px] bg-white rounded-full flex justify-center items-center absolute bottom-[-11px] right-2">
                    <button onClick={clickHandler} >
                        {
                            likedCourses.includes(course.id) ? (<FcLike fontSize="1.75rem" />) :
                             (<FcLikePlaceholder fontSize="1.75rem" />)
                        }
                    </button>
                </div>
            </div>

                <div className="p-4 text-white ">
                    <p className="font-semibold text-large leading-6">{course.title}</p>
                    <p className="mt-2 ">
                        
                        {course.description.length > 100 ? (course.description.substr(0, 100)) + "..." : (course.description)}
                        </p>
                </div>
            
        </div>
    );
}

export default Card;
