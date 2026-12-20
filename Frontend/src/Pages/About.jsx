import React from "react";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-112.5' src={assets.Aboutus} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-800'>
          <p>Scorp was born from a simple idea: great style should feel effortless. We design premium linen shirts, tailored trousers, office wear and everyday essentials for people who like to look sharp without trying too hard</p>
          <p>Every collection, curated by Kiri, mixes clean cuts, soft fabrics and a bold edge inspired by the scorpion. Our goal is to help you dress with confidence, whether you are heading to the office, a dinner or a weekend out</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission is to make premium fashion simple and accessible. We want every customer to find clothing that fits well, feels comfortable and lasts for years. We choose quality over quantity, release thoughtful collections instead of fast trends, and build a brand that people are proud to wear.</p>
        </div>

      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-black'>Every Scorp piece goes through careful checks before it reaches you. We inspect fabric quality, stitching, fit and finishing on each item, and we only ship products that meet our standards. If something does not feel right, our easy 30-day return and exchange policy has you covered</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convence:</b>
          <p className='text-black'>Shopping with Scorp is quick and hassle-free. Browse the full collection, filter by category and type, and place your order in a few clicks. Choose Cash on Delivery for peace of mind, track your order from your account, and enjoy easy exchanges if the size is not right</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-black'>Our team is here to help at every step, from choosing the right size to sorting out an order. We reply quickly, listen carefully and solve problems without the runaround. Your satisfaction matters to us, and we treat every customer the way we would want to be treated</p>
        </div>

      </div>

      <NewsletterBox/>
      
    </div>
  )
}

export default About
