import { GiOrbital } from "react-icons/gi";

export default function Bridge(){
  return(
    <section className="flex flex-col justify-center mt-80">
        <div id="container" className="max-w-full text-center mx-96">

          <div className="border h-150 flex justify-center items-center mt-48 mb-28">
            <h1 className="text-6xl">IMAGE</h1>
          </div>

          <h1 className="text-8xl font-medium">
            Every story begins with an idea.
            Through design, collaboration, and thoughtful execution,
            we shape it into a clear and purposeful digital experience.
          </h1>
          <div className="flex justify-center mt-25">
            <GiOrbital className="w-100 h-100"/>
          </div>
              <div className="mt-10 flex flex-col justify-center ">
                <p className="text-2xl text-center w-2xl mx-auto">A collaborative team designing and building digital experiences with purpose and care.</p>
                  <div className="border w-45 p-2 rounded-2xl mx-auto mt-5">
                   <a className="text-xl" href="">Meet Our Team</a>
                 </div>
              </div>
      </div>

    </section>
  )
}
