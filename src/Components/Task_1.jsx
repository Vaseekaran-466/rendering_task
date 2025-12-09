

const Task_1 = () => {

const box=true
const boxText=false


  return (
<>

{box ? <div className="flex justify-center items-center mt-30">
      <div className="bg-sky-400 w-50 h-50">
         {boxText && "hey buddy"}
       </div>
</div> : ""
}
</>
  )
}

export default Task_1


