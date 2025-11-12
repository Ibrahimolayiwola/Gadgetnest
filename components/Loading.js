import Spinner from "@/assets/spinner.svg";

const Loading = () => {
  return (
    <div className="bg-black opacity-40 fixed top-0 bottom-0 left-0 right-0 flex justify-center items-center z-30">
      <Spinner className="w-16 h-16 animate-spin fill-red-600" />
    </div>
  );
};

export default Loading;
