import React from "react";
import Card from "./Card";
import { useState,useEffect } from "react";

const Cards = (props) => {
    let courses = props.courses;
    let catagory = props.catagory;
    // liked courses
    const [likedCourses, setLikedCourses] = useState([]);

    function getCourses(){
         // returns you a list of all the courses
        // filter the courses based on the category
        if (catagory==="All"){ 
            let allCourses = [];
            Object.values(courses).forEach(array => {
                array.forEach((course) => {
                    allCourses.push(course);
                });
            });
        
        return allCourses;
    }

        else {
            return courses[catagory] || [ ];
        }


    }

   

    return (
        <div className="flex flex-wrap justify-center gap-4 mb-4">
        {
            getCourses().map((course) => {
                 return <Card key= {course.id} course={course}
                 likedCourses={likedCourses} 
                 setLikedCourses={setLikedCourses}/>
            })
        }
        </div>
            
    );
};

export default Cards;
