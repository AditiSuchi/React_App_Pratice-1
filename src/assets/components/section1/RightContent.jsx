import RightCard from "./rightcard";

const RightContent = (props) => {
  return (
    <>
      <div id ='right' className=" h-full w-2/3  py-4 px-4 flex flex-nowrap gap-5 overflow-x-auto">
        {props.users.map(function (elem,idx) {
          return <RightCard key={idx} id ={idx} img={elem.img} tag={elem.tag} />;
        })}
      </div>
    </>
  );
};

export default RightContent;
