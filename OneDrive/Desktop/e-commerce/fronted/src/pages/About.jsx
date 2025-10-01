import React from 'react'
import Title from '../components/Title';
import { assets } from '../assets/assets';
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
    return (
        <div>

            <div className='text-2xl text-center pt-8 border-t'>
                <Title text1={'ABOUT'} text2={'US'} />

            </div>
            <div className='my-10 flex flex-col md:flex-row gap-6'>
                <img className='w-full md:max-w-[450px]' src={assets.about_img} alt='' />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
                    <p>Our men’s wear collection is designed to suit every part of your lifestyle. Whether you’re dressing for a casual outing, an important meeting, or a workout session, you’ll find the right mix of comfort and style. Explore everyday basics like t-shirts, jeans, and hoodies.</p>
                    <p>Celebrate your individuality with our women’s wear line, carefully curated for all occasions. From relaxed casual outfits like tops, dresses, and denim to refined formal wear that empowers you at work, we have something for every mood and moment. Our ethnic collection brings timeless elegance with sarees, kurtas, and festive wear.</p>
                    <b className='text-gray-800'>Our Mission</b>
                    <p>Our mission is to make fashion accessible, stylish, and meaningful for everyone. We believe clothing is more than just what you wear — it’s how you express yourself, celebrate your culture, and feel confident in your everyday life.  </p>
                </div>
            </div>

            <div className='text-xl py-4'>
                <Title text1={'WHY'} text2={'CHOOSE US'} />
            </div>

            <div className='flex flex-col md:flex-row text-sm mb-20'>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Quality Assurance: </b>
                    <p className='text-gray-600'>We are committed to delivering products that meet the highest standards of quality.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Convenience: </b>
                    <p className='text-gray-600'>We make shopping simple, seamless, and stress-free. With an easy-to-navigate website.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Exceptional Customer Service: </b>
                    <p className='text-gray-600'>Our dedicated customer service team is always ready to answer your questions.</p>
                </div>
            </div>

            <NewsletterBox />
        </div>
    )
}

export default About