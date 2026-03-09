import React from 'react'
import hero from "@/public/img/hero.jpg"
import Image from 'next/image'

function Section() {
  return (
    <div>
      <section className="bg-blue-900  text-white h-[60vh] mt-[57px] grid md:grid-cols-2 rounded-2xl mx-[67px]">
        <div className="px-[67px] w-full h-full flex flex-col justify-center items-center">
          <div>
            <div className="mb-[50px]">
              <h1 className="text-5xl">Elevate your audio Journey</h1>
              <p className="mt-[20px]">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo eius dolorum et illo! Expedita sint asperiores excepturi, qui a eius reiciendis ullam adipisci vel ipsam quo quis doloribus sunt ipsum?
              </p>
            </div>
            <div className="flex gap-[10px] pt-[5px]">
              <button className="border border-white p-[7px] rounded-[4px] bg-blue-500">
                Show now
              </button>
              <button className="border border-white p-[7px] rounded-[4px]">
                Learn more
              </button>
            </div>
          </div>
        </div>

        <div className="w-full h-[60vh] overflow-hidden">
          <Image
            className="w-full object-cover h-full"
            src={hero}
            width={600}
            height={600}
            alt="hero"
          />
        </div>
      </section>
    </div>
  )
}

export default Section