import useWindowResize from "../hooks/useWindowResize"



function ReRender() {
    const {height,width} = useWindowResize();
    console.log("rerenders")
  return (
    <div>
        <h1>height:{height} - width:{width}</h1>
    </div>
  )
}

export default ReRender