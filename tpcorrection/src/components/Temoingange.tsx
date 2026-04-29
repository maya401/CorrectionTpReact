import { useEffect, useState } from "react";
import baseApi from "./BaseApi";
import type { CommentType } from "./typage/types";
import { SlArrowLeft, SlArrowRight } from "react-icons/sl";

export default function Temoignage() {
  const [comments, setComments] = useState<CommentType[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    baseApi.get("/comments").then((res) => {
      setComments(res.data);
       setLoading(false)
    });
  }, []);

  console.log(comments)


  function handleClick() {
    if (index === comments.length - 1) {
      setIndex(0);
      return;
    }
    setIndex(index + 1);
  }

  function Precedent() {
    if (index === 0) {
      setIndex(comments.length - 1);
      return;
    }
    setIndex(index - 1);
  }

  if (loading) {
  return <div>Chargement...</div>;
}


  return (
    <div>
      <div className="relative mb-20">
        <img
          src="/children-laptop.png"
          alt="image enfant"
          className=" w-[400px] h-[400px]  object-cover"
        />

        <SlArrowLeft 
          className="size-8  top-40 absolute left-0 bg-white"
          onClick={Precedent}
        />
        <SlArrowRight
          className="size-8  top-40 absolute right-0 text-white"
          onClick={handleClick}
        />

        <div className="w-[400px]  max-w-[400px] h-[200px] max-h-[200px] rounded-lg bg-white absolute top-70 left-24 shadow-lg shadow-gray-600 ">
          <span className="bg-orange-600 rounded-lg h-full w-2 absolute top-0 left-0 "></span>
          <span className="bg-gray-400 rounded-lg h-30 w-0.5 absolute top-4 left-6  "></span>
          <p className="flex flex-col gap-5 ml-10 mt-3">
            {" "}
            " {comments[index].body} "
            <span> name : " {comments[index].name} "</span>
          </p>
        </div>
      </div>
    </div>
  );
}

{/* { comments.map((comment: CommentType) => (
  <p key={comment.id} className="flex flex-col gap-5 ml-10 mt-3">
    {" "}
    " {comment.body} "<span> name : " {comment.name} "</span>{" "}
  </p>
))} */}