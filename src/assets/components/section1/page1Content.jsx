import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Page1ontent = (props) => {
  return (
    <>
      <div className=" flex items-center gap-10 py-10 px-9 h-[90vh]" >
        <LeftContent/>
        <RightContent users={props.users} />
      </div>
    </>
  );
};

export default Page1ontent;
