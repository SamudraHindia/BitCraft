export default function Hero(){
  return(
    <section className="h-screen py-60 p-15 ">
      <div id="container" className=" max-w-full mx-auto">
        <div className="flex flex-col gap-8  max-w-5xl">
            <h1 className="text-9xl font-medium"> Digital products designed with purpose </h1>
            <p className="text-3xl">We are a small web team specializing in modern, fast, and scalable websites for businesses and startups.</p>
        </div>
        <div id="button" className="border rounded-2xl w-45 p-2 flex justify-center mt-5 hover:bg-black hover:text-white">
            <a className="text-xl" href="">Talk To Us</a>
        </div>
      </div>
      <div className="items-center flex justify-around mt-80">
        <h1 className="text-9xl font-bold">-</h1>
        <h1 className="text-9xl font-bold">B</h1>
        <h1 className="text-9xl font-bold">I</h1>
        <h1 className="text-9xl font-bold">T</h1>
        <h1 className="text-9xl font-bold">C</h1>
        <h1 className="text-9xl font-bold">R</h1>
        <h1 className="text-9xl font-bold">A</h1>
        <h1 className="text-9xl font-bold">F</h1>
        <h1 className="text-9xl font-bold">T</h1>
        <h1 className="text-9xl font-bold">-</h1>
      </div>
    </section>
  )
}
