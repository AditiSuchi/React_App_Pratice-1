const RightCardContent = (props) => {
  return (
    <>
    
      <div className="absolute top-0 left-0 h-full w-full p-7 flex flex-col justify-between ">
        <h1 className="bg-white text-2xl font-semibold h-10 w-10  flex justify-center items-center rounded-full">
          {props.id+1}
        </h1>
        <div>
          <p className="text-lg leading-normal text-white mb-2 ">
            Lorem ipsum dolor sit amet consectetur adipisicing.
          </p>
          <div className="flex justify-between ">
            <button className="bg-blue-600 text-white font-medium px-7 rounded-2xl py-1">
             {props.tag}
            </button>
            <button>
              <i className="ri-arrow-right-line  bg-blue-600 text-white font- text-xl px-2  rounded-full py-1"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RightCardContent;
